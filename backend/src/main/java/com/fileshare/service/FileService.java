package com.fileshare.service;

import com.fileshare.dto.FileResponseDTO;
import com.fileshare.entity.FileEntity;
import com.fileshare.exception.FileNotFoundException;
import com.fileshare.repository.FileRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.InputStream;
import java.time.Duration;
import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service @RequiredArgsConstructor @Slf4j
public class FileService {

    private final FileRepository    fileRepository;
    private final MinioService      minioService;
    private final RedisTemplate<String, Object> redisTemplate;

    private static final String REDIS_PREFIX = "file:download:";

    // ── Upload ────────────────────────────────────────────────────
    public FileResponseDTO uploadFile(MultipartFile file) {
        String shareCode  = UUID.randomUUID().toString().replace("-", "").substring(0, 16);
        String objectName = shareCode + "_" + file.getOriginalFilename();

        minioService.uploadFile(objectName, file);

        FileEntity saved = fileRepository.save(FileEntity.builder()
            .fileName(file.getOriginalFilename())
            .fileType(file.getContentType())
            .fileSize(file.getSize())
            .shareCode(shareCode)
            .minioPath(objectName)
            .build());

        log.info("File saved: id={}, shareCode={}", saved.getId(), saved.getShareCode());
        return toDTO(saved);
    }

    // ── List all ─────────────────────────────────────────────────
    public List<FileResponseDTO> getAllFiles() {
        return fileRepository.findAllByOrderByCreatedAtDesc()
            .stream().map(this::toDTO).collect(Collectors.toList());
    }

    // ── Get by id ────────────────────────────────────────────────
    public FileResponseDTO getFileById(Long id) {
        return toDTO(fileRepository.findById(id)
            .orElseThrow(() -> new FileNotFoundException("File not found: " + id)));
    }

    // ── Metadata by shareCode ────────────────────────────────────
    public FileResponseDTO getFileByShareCode(String shareCode) {
        return toDTO(fileRepository.findByShareCode(shareCode)
            .orElseThrow(() -> new FileNotFoundException("File not found: " + shareCode)));
    }

    // ── Download with Redis cache-aside ───────────────────────────
    public InputStream downloadByShareCode(String shareCode) {
        String key    = REDIS_PREFIX + shareCode;
        Object cached = redisTemplate.opsForValue().get(key);
        String minioPath;

        if (cached != null) {
            minioPath = cached.toString();
            log.info("Cache HIT  → shareCode={}", shareCode);
        } else {
            FileEntity entity = fileRepository.findByShareCode(shareCode)
                .orElseThrow(() -> new FileNotFoundException("File not found: " + shareCode));
            minioPath = entity.getMinioPath();
            redisTemplate.opsForValue().set(key, minioPath, Duration.ofMinutes(30));
            log.info("Cache MISS → stored in Redis, shareCode={}", shareCode);
        }
        return minioService.downloadFile(minioPath);
    }

    // ── Delete ────────────────────────────────────────────────────
    public void deleteFile(Long id) {
        FileEntity entity = fileRepository.findById(id)
            .orElseThrow(() -> new FileNotFoundException("File not found: " + id));
        minioService.deleteFile(entity.getMinioPath());
        redisTemplate.delete(REDIS_PREFIX + entity.getShareCode());
        fileRepository.delete(entity);
        log.info("Deleted file id={}", id);
    }

    // ── Mapper ────────────────────────────────────────────────────
    private FileResponseDTO toDTO(FileEntity e) {
        return FileResponseDTO.builder()
            .id(e.getId())
            .fileName(e.getFileName())
            .fileType(e.getFileType())
            .fileSize(e.getFileSize())
            .shareCode(e.getShareCode())
            .shareLink("/api/files/download/" + e.getShareCode())
            .minioPath(e.getMinioPath())
            .createdAt(e.getCreatedAt())
            .build();
    }
}
