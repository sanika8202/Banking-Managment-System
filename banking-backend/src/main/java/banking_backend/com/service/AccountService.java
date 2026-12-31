package banking_backend.com.service;

import java.math.BigDecimal;
import java.util.UUID;

import org.springframework.stereotype.Service;

import banking_backend.com.entity.Account;
import banking_backend.com.entity.User;
import banking_backend.com.repository.AccountRepository;
import banking_backend.com.repository.UserRepository;

@Service
public class AccountService {

    private final AccountRepository accountRepository;
    private final UserRepository userRepository;

    public AccountService(
            AccountRepository accountRepository,
            UserRepository userRepository) {

        this.accountRepository = accountRepository;
        this.userRepository = userRepository;
    }

    // Create Bank Account
    public Account createAccount(
            Long userId, String accountType) {

        // Find user
        User user = userRepository.findById(userId)
                .orElseThrow(() ->
                        new RuntimeException("User not found!"));

        // Create account object
        Account account = new Account();

        // Generate unique account number
        String accountNumber;

        do {
            accountNumber = UUID.randomUUID()
                    .toString()
                    .replace("-", "")
                    .substring(0, 12);
        } while (accountRepository
                .findByAccountNumber(accountNumber).isPresent());

        account.setAccountNumber(accountNumber);

        // Set account details
        account.setAccountType(accountType);
        account.setBalance(BigDecimal.ZERO);
        account.setUser(user);
        account.setStatus("ACTIVE");

        // Save account in database
        return accountRepository.save(account);
    }

    // Check Account Balance
    public BigDecimal checkBalance(String accountNumber) {

        Account account = accountRepository
                .findByAccountNumber(accountNumber)
                .orElseThrow(() ->
                        new RuntimeException("Account not found!"));

        return account.getBalance();
    }
}