package banking_backend.com.service;

import org.springframework.stereotype.Service;

import banking_backend.com.entity.User;
import banking_backend.com.repository.UserRepository;

import org.mindrot.jbcrypt.BCrypt;

@Service
public class UserService {

    private final UserRepository userRepository;

    public UserService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    // User Registration
    public User registerUser(User user) {

        // Check email already exists
        if (userRepository.existsByEmail(user.getEmail())) {
            throw new RuntimeException("Email already registered!");
        }

        // Hash password
        String hashedPassword =
                BCrypt.hashpw(user.getPassword(), BCrypt.gensalt());

        user.setPassword(hashedPassword);

        // Save user in database
        return userRepository.save(user);
    }

    // User Login
    public User loginUser(String email, String password) {

        // Find user by email
        User user = userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new RuntimeException("User not found!"));

        // Verify password
        if (!BCrypt.checkpw(password, user.getPassword())) {
            throw new RuntimeException("Invalid password!");
        }

        return user;
    }
}