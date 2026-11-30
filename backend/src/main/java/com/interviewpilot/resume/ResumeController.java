package com.interviewpilot.resume;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.Map;
import java.util.Set;
import java.util.UUID;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.util.StringUtils;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.server.ResponseStatusException;

@RestController
@RequestMapping("/api/resumes")
public class ResumeController {
    private static final Set<String> ALLOWED = Set.of("pdf", "docx", "txt");
    private final Path uploadPath;

    public ResumeController(@Value("${app.upload-dir}") String uploadDir) {
        this.uploadPath = Path.of(uploadDir).toAbsolutePath().normalize();
    }

    @PostMapping
    public Map<String, Object> upload(@RequestParam("file") MultipartFile file) throws IOException {
        if (file.isEmpty()) throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Please select a file.");
        String original = StringUtils.cleanPath(file.getOriginalFilename() == null ? "resume" : file.getOriginalFilename());
        String extension = original.contains(".") ? original.substring(original.lastIndexOf('.') + 1).toLowerCase() : "";
        if (!ALLOWED.contains(extension)) throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Only PDF, DOCX and TXT files are supported.");
        if (file.getSize() > 10 * 1024 * 1024) throw new ResponseStatusException(HttpStatus.PAYLOAD_TOO_LARGE, "Maximum file size is 10 MB.");
        Files.createDirectories(uploadPath);
        String storedName = UUID.randomUUID() + "." + extension;
        Path destination = uploadPath.resolve(storedName).normalize();
        if (!destination.startsWith(uploadPath)) throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Invalid filename.");
        file.transferTo(destination);
        return Map.of("id", UUID.randomUUID().toString(), "originalFilename", original,
            "storedFilename", storedName, "sizeBytes", file.getSize(),
            "status", "UPLOADED", "message", "Upload received. Resume parsing will be enabled in the next phase.");
    }
}
