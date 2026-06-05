package com.my.total_jpa_back.orders.repository;

import com.my.total_jpa_back.common.entity.OrderStatus;
import com.my.total_jpa_back.orders.dto.OrderSearchCondition;
import com.my.total_jpa_back.orders.entity.UserOrder;
import lombok.extern.slf4j.Slf4j;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

import static org.junit.jupiter.api.Assertions.*;

@SpringBootTest
@Transactional
@Slf4j
class QueryDslOrderRepositoryTest {
    @Autowired
    QueryDslOrderRepository queryDslOrderRepository;

    @Test
    @DisplayName("QueryDSL 검색 테스트")
    void search() {
        OrderSearchCondition condition = new OrderSearchCondition();
        condition.setStatus(OrderStatus.COMPLETE);
        condition.setMinPrice(100000);
        condition.setMaxPrice(300000);
        condition.setUserName("Kim");
        List<UserOrder> results =  queryDslOrderRepository.search(condition);
        results.forEach(x -> log.info(String.valueOf(x)));
    }
}