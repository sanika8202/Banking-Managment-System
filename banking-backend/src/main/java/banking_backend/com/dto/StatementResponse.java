package banking_backend.com.dto;

import java.math.BigDecimal;
import java.time.LocalDateTime;

public class StatementResponse {

    private String transactionReference;
    private String transactionType;
    private BigDecimal amount;
    private BigDecimal debit;
    private BigDecimal credit;
    private String description;
    private String status;
    private LocalDateTime transactionDate;

    public StatementResponse(
            String transactionReference,
            String transactionType,
            BigDecimal amount,
            BigDecimal debit,
            BigDecimal credit,
            String description,
            String status,
            LocalDateTime transactionDate) {

        this.transactionReference = transactionReference;
        this.transactionType = transactionType;
        this.amount = amount;
        this.debit = debit;
        this.credit = credit;
        this.description = description;
        this.status = status;
        this.transactionDate = transactionDate;
    }

    public String getTransactionReference() {
        return transactionReference;
    }

    public String getTransactionType() {
        return transactionType;
    }

    public BigDecimal getAmount() {
        return amount;
    }

    public BigDecimal getDebit() {
        return debit;
    }

    public BigDecimal getCredit() {
        return credit;
    }

    public String getDescription() {
        return description;
    }

    public String getStatus() {
        return status;
    }

    public LocalDateTime getTransactionDate() {
        return transactionDate;
    }
}