package com.mydevdesk.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.Data;

@Entity
@Data
@Table(name = "Users")
public class User {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Size(min = 1, max = 50)
    @Column(unique = true, nullable = false)
    @NotBlank(message = "Username can not be Blank")
    private String username;

    @Size(min = 1, max = 50)
    @NotBlank(message = "Email can not be Blank")
    @Email(message = "Invalid Email formate")
    @Column(unique = true, nullable = false)
    private String email;

    @Size(min = 4,message = "password need to be a least 4 character")
    @NotBlank(message = "Password can not be Blank")
    private String password;

    @NotBlank(message = "Name can not be Blank")
    private  String fullName;

}
