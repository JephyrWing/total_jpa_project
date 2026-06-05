package com.my.total_jpa_back.orders.dto;

import com.my.total_jpa_back.common.entity.OrderStatus;
import lombok.Getter;
import lombok.Setter;

// QueryDSL에서 사용할 조건에 대한 리스트의 DTO
@Getter
@Setter
public class OrderSearchCondition {
    // 주문 상태로 검색
    private OrderStatus status;

    // 최저 가격 검색용 변수
    // 객체로 사용하는 이유는 null 처리 때문
    private Integer minPrice;

    // 상한 가격 검색용 변수
    private Integer maxPrice;

    // 고객 이름 검색용
    private String userName;
}
