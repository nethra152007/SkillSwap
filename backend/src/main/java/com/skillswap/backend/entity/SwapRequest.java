package com.skillswap.backend.entity;

import jakarta.persistence.*;
import java.math.BigDecimal;

@Entity
@Table(name = "swap_request")
public class SwapRequest {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "request_id")
    private Integer requestId;

    @Column(name = "sender_id", nullable = false)
    private Integer senderId;

    @Column(name = "receiver_id", nullable = false)
    private Integer receiverId;

    @Column(name = "sender_skill_id", nullable = false)
    private Integer senderSkillId;

    @Column(name = "receiver_skill_id", nullable = false)
    private Integer receiverSkillId;

    @Column(name = "match_score")
    private BigDecimal matchScore;

    @Column(name = "message")
    private String message;

    @Column(name = "status")
    private String status = "PENDING";

    public SwapRequest() {}

    public Integer getRequestId() {
        return requestId;
    }

    public void setRequestId(Integer requestId) {
        this.requestId = requestId;
    }

    public Integer getSenderId() {
        return senderId;
    }

    public void setSenderId(Integer senderId) {
        this.senderId = senderId;
    }

    public Integer getReceiverId() {
        return receiverId;
    }

    public void setReceiverId(Integer receiverId) {
        this.receiverId = receiverId;
    }

    public Integer getSenderSkillId() {
        return senderSkillId;
    }

    public void setSenderSkillId(Integer senderSkillId) {
        this.senderSkillId = senderSkillId;
    }

    public Integer getReceiverSkillId() {
        return receiverSkillId;
    }

    public void setReceiverSkillId(Integer receiverSkillId) {
        this.receiverSkillId = receiverSkillId;
    }

    public BigDecimal getMatchScore() {
        return matchScore;
    }

    public void setMatchScore(BigDecimal matchScore) {
        this.matchScore = matchScore;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }
}