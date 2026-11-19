package com.mydevdesk.dto;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.Data;

@Data
public class RegisterRequest {

    @Size(min = 1, max = 50)
    @NotBlank(message = "Username can not be Blank")
    private String username;

    @Size(min = 1, max = 50)
    @NotBlank(message = "Email can not be Blank")
    @Email(message = "Invalid Email formate")
    private String email;

    @Size(min = 4,message = "password need to be a least 4 character")
    @NotBlank(message = "Password can not be Blank")
    private String password;

    @NotBlank(message = "Name can not be Blank")
    private  String fullName;


}
