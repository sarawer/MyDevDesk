package com.mydevdesk.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class LoginRequest {

    @NotBlank(message = "Username or Email can not be Blank")
    private String usernameOrEmail;
    @NotBlank(message = "password can not be blank")
    private String password;

}
