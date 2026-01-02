package com.university.user.service;

import com.university.user.dto.AuthResponse;
import com.university.user.dto.LoginRequest;
import com.university.user.dto.RegisterRequest;
import com.university.user.dto.UserDto;
import com.university.user.model.User;
import com.university.user.repository.UserRepository;
import com.university.user.security.JwtUtils;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AuthService {

        private final UserRepository repository;
        private final PasswordEncoder passwordEncoder;
        private final JwtUtils jwtUtils;
        private final AuthenticationManager authenticationManager;

        public AuthResponse register(RegisterRequest request) {
                User user = User.builder()
                                .firstName(request.getFirstName())
                                .lastName(request.getLastName())
                                .email(request.getEmail())
                                .password(passwordEncoder.encode(request.getPassword()))
                                .role(request.getRole() != null ? request.getRole()
                                                : com.university.user.model.Role.STUDENT)
                                .build();
                repository.save(user);
                String jwtToken = jwtUtils.generateToken(user);

                UserDto userDto = UserDto.builder()
                                .id(user.getId())
                                .firstName(user.getFirstName())
                                .lastName(user.getLastName())
                                .email(user.getEmail())
                                .role(user.getRole())
                                .build();

                return AuthResponse.builder()
                                .token(jwtToken)
                                .user(userDto)
                                .build();
        }

        public AuthResponse authenticate(LoginRequest request) {
                System.out.println("Authenticating user: " + request.getEmail());
                try {
                        authenticationManager.authenticate(
                                        new UsernamePasswordAuthenticationToken(
                                                        request.getEmail(),
                                                        request.getPassword()));
                        System.out.println("Authentication successful for: " + request.getEmail());
                } catch (Exception e) {
                        System.err.println("Authentication failed for " + request.getEmail() + ": " + e.getMessage());
                        throw e;
                }
                User user = repository.findByEmail(request.getEmail())
                                .orElseThrow();
                String jwtToken = jwtUtils.generateToken(user);

                UserDto userDto = UserDto.builder()
                                .id(user.getId())
                                .firstName(user.getFirstName())
                                .lastName(user.getLastName())
                                .email(user.getEmail())
                                .role(user.getRole())
                                .build();

                return AuthResponse.builder()
                                .token(jwtToken)
                                .user(userDto)
                                .build();
        }
}
