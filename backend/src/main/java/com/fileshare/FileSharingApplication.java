package com.fileshare;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cache.annotation.EnableCaching;

@SpringBootApplication
@EnableCaching
public class FileSharingApplication {
    public static void main(String[] args) {
        SpringApplication.run(FileSharingApplication.class, args);
    }
}
