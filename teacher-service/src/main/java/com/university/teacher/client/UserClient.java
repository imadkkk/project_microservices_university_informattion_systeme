package com.university.teacher.client;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;

@FeignClient(name = "user-service", path = "/api/v1/auth")
public interface UserClient {

    @PostMapping("/register")
    AuthResponse register(@RequestBody RegisterRequest request);
}
