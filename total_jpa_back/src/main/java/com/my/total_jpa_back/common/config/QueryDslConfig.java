package com.my.total_jpa_back.common.config;

import com.querydsl.jpa.impl.JPAQueryFactory;
import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

// QueryDsl을 사용하기 위해 필요
@Configuration
public class QueryDslConfig {
    // 영속성 컨텍스트 관리
    @PersistenceContext
    EntityManager em;

    @Bean
    public JPAQueryFactory queryFactory() {
        return new JPAQueryFactory(em);
    }
}
