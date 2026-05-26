package com.fileshare.dto;

import lombok.*;
import java.time.LocalDateTime;

@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class FileResponseDTO {
    private Long id;
    private String fileName;
    private String fileType;
    private Long fileSize;
    private String shareCode;
    private String shareLink;
    private String minioPath;
    private LocalDateTime createdAt;
}
