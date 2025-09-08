package com.woo.app.domain.user.repository;


import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.transaction.annotation.Transactional;

import com.woo.app.domain.user.entity.UserEntity;

public interface UserRepository extends JpaRepository<UserEntity, Long> {
	
	Boolean existsByUsername(String username); //usernaem 존재여부 existsBy boolean 리턴
	
	//회원 정보 수정시 자체 로그인 여부, 잠김 여부를 확인
	Optional<UserEntity> findByUsernameAndIsLockAndIsSocial(String username, Boolean isLock, Boolean isSocial); //
	Optional<UserEntity> findByUsernameAndIsLock(String username, Boolean isLock);
	Optional<UserEntity> findByUsernameAndIsSocial(String username, Boolean social);
	
	@Transactional
	void deleteByUsername(String username);
	
	
}