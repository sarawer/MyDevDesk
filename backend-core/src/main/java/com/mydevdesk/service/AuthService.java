package com.mydevdesk.service;

import com.mydevdesk.dto.AuthResponse;
import com.mydevdesk.dto.LoginRequest;
import com.mydevdesk.dto.RegisterRequest;
import com.mydevdesk.dto.UserResponse;
import com.mydevdesk.model.User;
import com.mydevdesk.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.apache.commons.validator.routines.EmailValidator;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
@RequiredArgsConstructor
public class AuthService {
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;


    public UserResponse register(RegisterRequest registerRequest){
        if(userRepository.existsByUsername(registerRequest.getUsername())) {
            throw new IllegalArgumentException("Username is already in use");
        }


            if(userRepository.existsByEmail(registerRequest.getEmail())){
                throw new IllegalArgumentException("Email is already in use");
            }



        User user = new User();
        user.setUsername(registerRequest.getUsername());
        user.setEmail(registerRequest.getEmail());
        user.setPassword(passwordEncoder.encode(registerRequest.getPassword()));
        user.setFullName(registerRequest.getFullName());
        userRepository.save(user);

        UserResponse userResponse = new UserResponse();
        userResponse.setUsername(user.getUsername());
        userResponse.setEmail(user.getEmail());
        userResponse.setFullName(user.getFullName());
        userResponse.setId(user.getId());

        return  userResponse;
    }


    public AuthResponse login(LoginRequest loginRequest){
        boolean isEmail= EmailValidator.getInstance().isValid(loginRequest.getUsernameOrEmail());
        Optional<User> foundUser;

        if(isEmail){
            if(!userRepository.existsByEmail(loginRequest.getUsernameOrEmail())){
                throw new IllegalArgumentException("no account found with this email");
            }
            foundUser = userRepository.findByEmail(loginRequest.getUsernameOrEmail());
        }else{
            if(!userRepository.existsByUsername(loginRequest.getUsernameOrEmail())){
                throw new IllegalArgumentException("no account found with this Username");
            }
            foundUser = userRepository.findByUsername(loginRequest.getUsernameOrEmail());
        }

        User user=foundUser.get();

        if(!passwordEncoder.matches(loginRequest.getPassword(),user.getPassword())){
            throw new IllegalArgumentException("Wrong password");
        }


        UserResponse userResponse = new UserResponse();
        userResponse.setId(user.getId());
        userResponse.setUsername(user.getUsername());
        userResponse.setEmail(user.getEmail());
        userResponse.setFullName(user.getFullName());


        String token=jwtService.generateToken(user.getUsername());
        AuthResponse authResponse = new AuthResponse(token,userResponse);

        return authResponse;
    }

    public User getUserByUsername(String username) {
        return userRepository.findByUsername(username)
                .orElseThrow(() ->
                        new IllegalArgumentException("User not found")
                );
    }
}
