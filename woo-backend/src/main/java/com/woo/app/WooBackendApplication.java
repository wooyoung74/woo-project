package com.woo.app;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.scheduling.annotation.EnableScheduling;

@EnableScheduling
@SpringBootApplication
public class WooBackendApplication {

	public static void main(String[] args) {
		SpringApplication.run(WooBackendApplication.class, args);
	}

}
