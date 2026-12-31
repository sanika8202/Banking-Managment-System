package banking_backend.com.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import banking_backend.com.entity.Account;

import java.util.Optional;
import java.util.List;

public interface AccountRepository extends JpaRepository<Account, Long> {

    Optional<Account> findByAccountNumber(String accountNumber);

    List<Account> findByUser_Id(Long userId);

}