package com.mydevdesk.controller;

import com.mydevdesk.dto.AuthResponse;
import com.mydevdesk.dto.LoginRequest;
import com.mydevdesk.dto.RegisterRequest;
import com.mydevdesk.dto.UserResponse;
import com.mydevdesk.model.User;
import com.mydevdesk.service.AuthService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.security.core.Authentication;

@RestController
@RequiredArgsConstructor
public class AuthController {
    private final AuthService authService;

    @PostMapping("/register")
    public UserResponse register(@Valid @RequestBody RegisterRequest registerRequest) {
        return authService.register(registerRequest);
    }

    @PostMapping("/login")
    public AuthResponse login(@Valid @RequestBody LoginRequest loginRequest) {
        return authService.login(loginRequest);
    }

    @GetMapping("/auth/me")
    public UserResponse me(Authentication authentication) {
        String username = authentication.getName();

        User user = authService.getUserByUsername(username);

        UserResponse response = new UserResponse();
        response.setId(user.getId());
        response.setUsername(user.getUsername());
        response.setEmail(user.getEmail());
        response.setFullName(user.getFullName());

        return response;
    }

}
