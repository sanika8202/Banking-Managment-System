package banking_backend.com.controller;

import java.util.HashMap;
import java.util.Map;
import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import banking_backend.com.dto.DepositRequest;
import banking_backend.com.dto.WithdrawRequest;
import banking_backend.com.dto.TransferRequest;
import banking_backend.com.dto.StatementResponse;

import banking_backend.com.entity.Transaction;
import banking_backend.com.service.TransactionService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/transactions")
public class TransactionController {

    private final TransactionService transactionService;

    public TransactionController(TransactionService transactionService) {
        this.transactionService = transactionService;
    }

    // 1. Deposit Money API
    @PostMapping("/deposit")
    public ResponseEntity<?> deposit(
            @Valid @RequestBody DepositRequest request) {

        Transaction transaction = transactionService.deposit(
                request.getAccountNumber(),
                request.getAmount()
        );

        Map<String, Object> response = new HashMap<>();

        response.put("message", "Money deposited successfully!");
        response.put("transactionReference",
                transaction.getTransactionReference());
        response.put("amount", transaction.getAmount());
        response.put("transactionType",
                transaction.getTransactionType());

        return ResponseEntity.ok(response);
    }

    // 2. Withdraw Money API
    @PostMapping("/withdraw")
    public ResponseEntity<?> withdraw(
            @Valid @RequestBody WithdrawRequest request) {

        Transaction transaction = transactionService.withdraw(
                request.getAccountNumber(),
                request.getAmount()
        );

        Map<String, Object> response = new HashMap<>();

        response.put("message", "Money withdrawn successfully!");
        response.put("transactionReference",
                transaction.getTransactionReference());
        response.put("amount", transaction.getAmount());
        response.put("transactionType",
                transaction.getTransactionType());

        return ResponseEntity.ok(response);
    }

    // 3. Transfer Money API
    @PostMapping("/transfer")
    public ResponseEntity<?> transfer(
            @Valid @RequestBody TransferRequest request) {

        Transaction transaction = transactionService.transfer(
                request.getSenderAccountNumber(),
                request.getReceiverAccountNumber(),
                request.getAmount()
        );

        Map<String, Object> response = new HashMap<>();

        response.put("message", "Money transferred successfully!");
        response.put("transactionReference",
                transaction.getTransactionReference());
        response.put("amount", transaction.getAmount());
        response.put("transactionType",
                transaction.getTransactionType());

        return ResponseEntity.ok(response);
    }

    // 4. Transaction History API
    @GetMapping("/history/{accountId}")
    public ResponseEntity<?> getTransactionHistory(
            @PathVariable Long accountId) {

        return ResponseEntity.ok(
                transactionService.getTransactionHistory(accountId)
        );
    }

    // 5. Account Statement API
    @GetMapping("/statement/{accountNumber}")
    public ResponseEntity<List<StatementResponse>> getAccountStatement(
            @PathVariable String accountNumber) {

        return ResponseEntity.ok(
                transactionService.getAccountStatement(accountNumber)
        );
    }
}