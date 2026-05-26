package com.fileshare.controller;

import com.fileshare.dto.FileResponseDTO;
import com.fileshare.service.FileService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import java.io.InputStream;
import java.util.List;

@RestController
@RequestMapping("/api/files")
@RequiredArgsConstructor
@Slf4j
public class FileController {

    private final FileService fileService;

    /* POST /api/files/upload */
    @PostMapping("/upload")
    public ResponseEntity<FileResponseDTO> upload(@RequestParam("file") MultipartFile file) {
        return ResponseEntity.status(HttpStatus.CREATED).body(fileService.uploadFile(file));
    }

    /* GET /api/files */
    @GetMapping
    public ResponseEntity<List<FileResponseDTO>> list() {
        return ResponseEntity.ok(fileService.getAllFiles());
    }

    /* GET /api/files/{id} */
    @GetMapping("/{id}")
    public ResponseEntity<FileResponseDTO> getById(@PathVariable Long id) {
        return ResponseEntity.ok(fileService.getFileById(id));
    }

    /* GET /api/files/meta/{shareCode} */
    @GetMapping("/meta/{shareCode}")
    public ResponseEntity<FileResponseDTO> getMeta(@PathVariable String shareCode) {
        return ResponseEntity.ok(fileService.getFileByShareCode(shareCode));
    }

    /* GET /api/files/download/{shareCode} */
    @GetMapping("/download/{shareCode}")
    public ResponseEntity<byte[]> download(@PathVariable String shareCode) {
        FileResponseDTO meta = fileService.getFileByShareCode(shareCode);
        try (InputStream stream = fileService.downloadByShareCode(shareCode)) {
            byte[] bytes = stream.readAllBytes();
            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.parseMediaType(
                meta.getFileType() != null ? meta.getFileType() : "application/octet-stream"));
            headers.setContentDisposition(
                ContentDisposition.attachment().filename(meta.getFileName()).build());
            headers.setContentLength(bytes.length);
            return ResponseEntity.ok().headers(headers).body(bytes);
        } catch (Exception e) {
            log.error("Download error for shareCode {}: {}", shareCode, e.getMessage());
            return ResponseEntity.status(500).build();
        }
    }

    /* DELETE /api/files/{id} */
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        fileService.deleteFile(id);
        return ResponseEntity.noContent().build();
    }
}
