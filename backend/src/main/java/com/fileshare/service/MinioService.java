package com.fileshare.service;

import com.fileshare.exception.StorageException;
import io.minio.*;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import java.io.InputStream;

@Service @RequiredArgsConstructor @Slf4j
public class MinioService {

    private final MinioClient minioClient;
    @Value("${minio.bucket}") private String bucket;

    public String uploadFile(String objectName, MultipartFile file) {
        try {
            minioClient.putObject(PutObjectArgs.builder()
                .bucket(bucket).object(objectName)
                .stream(file.getInputStream(), file.getSize(), -1)
                .contentType(file.getContentType()).build());
            log.info("Uploaded to MinIO: {}", objectName);
            return objectName;
        } catch (Exception e) {
            throw new StorageException("Upload failed: " + e.getMessage(), e);
        }
    }

    public InputStream downloadFile(String objectName) {
        try {
            return minioClient.getObject(GetObjectArgs.builder()
                .bucket(bucket).object(objectName).build());
        } catch (Exception e) {
            throw new StorageException("Download failed: " + e.getMessage(), e);
        }
    }

    public void deleteFile(String objectName) {
        try {
            minioClient.removeObject(RemoveObjectArgs.builder()
                .bucket(bucket).object(objectName).build());
            log.info("Deleted from MinIO: {}", objectName);
        } catch (Exception e) {
            throw new StorageException("Delete failed: " + e.getMessage(), e);
        }
    }
}
