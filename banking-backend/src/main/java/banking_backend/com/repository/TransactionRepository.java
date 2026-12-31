package banking_backend.com.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import banking_backend.com.entity.Transaction;

import java.util.List;

public interface TransactionRepository extends JpaRepository<Transaction, Long> {

    List<Transaction> findBySenderAccount_IdOrReceiverAccount_IdOrderByTransactionDateDesc(
            Long senderId, Long receiverId
    );

}