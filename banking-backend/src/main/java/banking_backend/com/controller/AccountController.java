package banking_backend.com.controller;

import java.math.BigDecimal;
import java.util.HashMap;
import java.util.Map;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import banking_backend.com.dto.AccountRequest;
import banking_backend.com.entity.Account;
import banking_backend.com.service.AccountService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/accounts")
public class AccountController {

    private final AccountService accountService;

    public AccountController(AccountService accountService) {
        this.accountService = accountService;
    }

    // Create Account API
    @PostMapping("/create")
    public ResponseEntity<?> createAccount(
            @Valid @RequestBody AccountRequest request) {

        Account account = accountService.createAccount(
                request.getUserId(),
                request.getAccountType()
        );

        Map<String, Object> response = new HashMap<>();

        response.put("message", "Account created successfully!");
        response.put("accountNumber", account.getAccountNumber());
        response.put("accountType", account.getAccountType());
        response.put("balance", account.getBalance());
        response.put("status", account.getStatus());

        return ResponseEntity.ok(response);
    }

    // Check Balance API
    @GetMapping("/balance/{accountNumber}")
    public ResponseEntity<?> checkBalance(
            @PathVariable String accountNumber) {

        BigDecimal balance = accountService.checkBalance(accountNumber);

        Map<String, Object> response = new HashMap<>();

        response.put("accountNumber", accountNumber);
        response.put("balance", balance);

        return ResponseEntity.ok(response);
    }
}