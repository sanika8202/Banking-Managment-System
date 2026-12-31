package banking_backend.com.service;

import java.math.BigDecimal;
import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import banking_backend.com.entity.Account;
import banking_backend.com.entity.Transaction;
import banking_backend.com.dto.StatementResponse;
import banking_backend.com.repository.AccountRepository;
import banking_backend.com.repository.TransactionRepository;

@Service
public class TransactionService {

    private final AccountRepository accountRepository;
    private final TransactionRepository transactionRepository;

    public TransactionService(
            AccountRepository accountRepository,
            TransactionRepository transactionRepository) {

        this.accountRepository = accountRepository;
        this.transactionRepository = transactionRepository;
    }

    // Generate Transaction Reference
    private String generateReference() {
        return UUID.randomUUID().toString();
    }

    // 1. Deposit Money
    @Transactional
    public Transaction deposit(
            String accountNumber, BigDecimal amount) {

        if (amount == null ||
                amount.compareTo(BigDecimal.ZERO) <= 0) {
            throw new RuntimeException("Invalid deposit amount!");
        }

        Account account = accountRepository
                .findByAccountNumber(accountNumber)
                .orElseThrow(() ->
                        new RuntimeException("Account not found!"));

        if (!"ACTIVE".equals(account.getStatus())) {
            throw new RuntimeException("Account is not active!");
        }

        account.setBalance(account.getBalance().add(amount));

        Transaction transaction = new Transaction();

        transaction.setTransactionReference(generateReference());
        transaction.setTransactionType("DEPOSIT");
        transaction.setAmount(amount);
        transaction.setReceiverAccount(account);
        transaction.setStatus("SUCCESS");
        transaction.setDescription("Money deposited");

        return transactionRepository.save(transaction);
    }

    // 2. Withdraw Money
    @Transactional
    public Transaction withdraw(
            String accountNumber, BigDecimal amount) {

        if (amount == null ||
                amount.compareTo(BigDecimal.ZERO) <= 0) {
            throw new RuntimeException("Invalid withdrawal amount!");
        }

        Account account = accountRepository
                .findByAccountNumber(accountNumber)
                .orElseThrow(() ->
                        new RuntimeException("Account not found!"));

        if (!"ACTIVE".equals(account.getStatus())) {
            throw new RuntimeException("Account is not active!");
        }

        if (account.getBalance().compareTo(amount) < 0) {
            throw new RuntimeException("Insufficient balance!");
        }

        account.setBalance(account.getBalance().subtract(amount));

        Transaction transaction = new Transaction();

        transaction.setTransactionReference(generateReference());
        transaction.setTransactionType("WITHDRAW");
        transaction.setAmount(amount);
        transaction.setSenderAccount(account);
        transaction.setStatus("SUCCESS");
        transaction.setDescription("Money withdrawn");

        return transactionRepository.save(transaction);
    }

    // 3. Transfer Money
    @Transactional
    public Transaction transfer(
            String senderNumber,
            String receiverNumber,
            BigDecimal amount) {

        if (amount == null ||
                amount.compareTo(BigDecimal.ZERO) <= 0) {
            throw new RuntimeException("Invalid transfer amount!");
        }

        if (senderNumber.equals(receiverNumber)) {
            throw new RuntimeException(
                    "Sender and receiver accounts cannot be same!");
        }

        Account sender = accountRepository
                .findByAccountNumber(senderNumber)
                .orElseThrow(() ->
                        new RuntimeException("Sender account not found!"));

        Account receiver = accountRepository
                .findByAccountNumber(receiverNumber)
                .orElseThrow(() ->
                        new RuntimeException("Receiver account not found!"));

        if (!"ACTIVE".equals(sender.getStatus())
                || !"ACTIVE".equals(receiver.getStatus())) {
            throw new RuntimeException("Both accounts must be active!");
        }

        if (sender.getBalance().compareTo(amount) < 0) {
            throw new RuntimeException("Insufficient balance!");
        }

        sender.setBalance(sender.getBalance().subtract(amount));
        receiver.setBalance(receiver.getBalance().add(amount));

        Transaction transaction = new Transaction();

        transaction.setTransactionReference(generateReference());
        transaction.setTransactionType("TRANSFER");
        transaction.setAmount(amount);
        transaction.setSenderAccount(sender);
        transaction.setReceiverAccount(receiver);
        transaction.setStatus("SUCCESS");
        transaction.setDescription("Money transferred");

        return transactionRepository.save(transaction);
    }

    // 4. Transaction History
    public List<Transaction> getTransactionHistory(Long accountId) {

        return transactionRepository
                .findBySenderAccount_IdOrReceiverAccount_IdOrderByTransactionDateDesc(
                        accountId, accountId);
    }

    // 5. Account Statement
    public List<StatementResponse> getAccountStatement(
            String accountNumber) {

        // Find Account
        Account account = accountRepository
                .findByAccountNumber(accountNumber)
                .orElseThrow(() ->
                        new RuntimeException("Account not found!"));

        // Find All Transactions
        List<Transaction> transactions =
                transactionRepository
                .findBySenderAccount_IdOrReceiverAccount_IdOrderByTransactionDateDesc(
                        account.getId(),
                        account.getId()
                );

        // Convert Transaction into Statement Response
        return transactions.stream().map(transaction -> {

            BigDecimal debit = BigDecimal.ZERO;
            BigDecimal credit = BigDecimal.ZERO;

            // Check outgoing transaction
            if (transaction.getSenderAccount() != null
                    && transaction.getSenderAccount().getId()
                    .equals(account.getId())) {

                debit = transaction.getAmount();
            }

            // Check incoming transaction
            if (transaction.getReceiverAccount() != null
                    && transaction.getReceiverAccount().getId()
                    .equals(account.getId())) {

                credit = transaction.getAmount();
            }

            return new StatementResponse(
                    transaction.getTransactionReference(),
                    transaction.getTransactionType(),
                    transaction.getAmount(),
                    debit,
                    credit,
                    transaction.getDescription(),
                    transaction.getStatus(),
                    transaction.getTransactionDate()
            );

        }).collect(Collectors.toList());
    }
}