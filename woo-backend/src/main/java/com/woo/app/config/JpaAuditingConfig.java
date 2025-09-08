package com.woo.app.config;

/** 
* Entity의 CreatedDate, LastModifiedDate를 위한 Config를 등록
*
**/
import org.springframework.context.annotation.Configuration;
import org.springframework.data.jpa.repository.config.EnableJpaAuditing;

@Configuration
@EnableJpaAuditing
public class JpaAuditingConfig {
}