package com.fileshare.exception;

import com.fileshare.dto.ErrorResponseDTO;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MaxUploadSizeExceededException;
import java.time.LocalDateTime;

@RestControllerAdvice
public class GlobalExceptionHandler {

    @ExceptionHandler(FileNotFoundException.class)
    public ResponseEntity<ErrorResponseDTO> notFound(FileNotFoundException ex) {
        return ResponseEntity.status(404).body(ErrorResponseDTO.builder()
            .status(404).error("Not Found").message(ex.getMessage())
            .timestamp(LocalDateTime.now()).build());
    }

    @ExceptionHandler(StorageException.class)
    public ResponseEntity<ErrorResponseDTO> storage(StorageException ex) {
        return ResponseEntity.status(500).body(ErrorResponseDTO.builder()
            .status(500).error("Storage Error").message(ex.getMessage())
            .timestamp(LocalDateTime.now()).build());
    }

    @ExceptionHandler(MaxUploadSizeExceededException.class)
    public ResponseEntity<ErrorResponseDTO> tooLarge(MaxUploadSizeExceededException ex) {
        return ResponseEntity.status(413).body(ErrorResponseDTO.builder()
            .status(413).error("File Too Large").message("Max file size is 100 MB.")
            .timestamp(LocalDateTime.now()).build());
    }

    @ExceptionHandler(Exception.class)
    public ResponseEntity<ErrorResponseDTO> general(Exception ex) {
        return ResponseEntity.status(500).body(ErrorResponseDTO.builder()
            .status(500).error("Internal Server Error").message(ex.getMessage())
            .timestamp(LocalDateTime.now()).build());
    }
}
