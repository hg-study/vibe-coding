package com.example.demo.Config.auth.jwt;

public class JWTProperties {

    // [수정] 기존 1분/2분은 너무 짧아 정상 사용 중에도 세션이 끊기는 문제가 있어 현실적인 값으로 조정
    public static final int ACCESS_TOKEN_EXPIRATION_TIME=1000*60*30;        // AccessToken 만료시간: 30분 (밀리초 단위)
    public static final int REFRESH_TOKEN_EXPIRATION_TIME=1000*60*60*24*7;  // RefreshToken 만료시간: 7일 (밀리초 단위)
    public static final String ACCESS_TOKEN_COOKIE_NAME="access-token";
    public static final String REFRESH_TOKEN_COOKIE_NAME="refresh-token";
    
    //AccessToken 만료시간 != AccessToken Cookie 만료시간
    //-> RefreshToken 을 따로 관리하는 경우
    public static final int ACCESS_TOKEN_COOKIE_EXPIRATION_TIME=ACCESS_TOKEN_EXPIRATION_TIME;

}
