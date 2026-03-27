package com.example.demo.util;

import io.jsonwebtoken.*;
import io.jsonwebtoken.security.Keys;
import io.jsonwebtoken.security.WeakKeyException;
import org.springframework.stereotype.Component;

import javax.crypto.SecretKey;
import java.util.Date;
import java.util.HashMap;
import java.util.Map;

@Component
public class JWTUtil {

    /**
     * 生成JWT Token（适配你传入的三个参数）
     * @param account 账号（载荷数据）
     * @param expireTime 过期时间（毫秒，比如7200000表示2小时）
     * @param secret 密钥字符串（必须≥32个字符，否则抛异常）
     * @return 生成的token
     */
    public String generateTokenByAP(String account, long expireTime, String secret) {
        // 1. 校验密钥长度，转换为合规的SecretKey
        SecretKey secretKey = getValidSecretKey(secret);

        // 2. 构建JWT载荷
        Map<String, Object> claims = new HashMap<>();
        claims.put("account", account); // 把账号存入载荷

        // 3. 生成Token（新版JJWT API）
        return Jwts.builder()
                .setClaims(claims) // 设置自定义载荷
                .setIssuedAt(new Date()) // 签发时间
                .setExpiration(new Date(System.currentTimeMillis() + expireTime)) // 过期时间（使用传入的time）
                .signWith(secretKey, SignatureAlgorithm.HS256) // 用合规密钥签名
                .compact();
    }

    /**
     * 校验并转换密钥：确保密钥≥256位（32字符），转换为SecretKey
     * @param secret 传入的密钥字符串
     * @return 合规的SecretKey
     */
    private SecretKey getValidSecretKey(String secret) {
        // 校验密钥长度（32字符=256位）
        if (secret == null || secret.length() < 32) {
            throw new WeakKeyException("密钥长度必须≥32个字符（256位），当前长度：" + (secret == null ? 0 : secret.length()));
        }
        // 将字符串密钥转换为HS256所需的SecretKey
        return Keys.hmacShaKeyFor(secret.getBytes());
    }

    // 【可选】保留token解析方法，方便后续验证token使用
    public Claims parseToken(String token, String secret) {
        SecretKey secretKey = getValidSecretKey(secret);
        try {
            return Jwts.parserBuilder()
                    .setSigningKey(secretKey)
                    .build()
                    .parseClaimsJws(token)
                    .getBody();
        } catch (ExpiredJwtException e) {
            throw new RuntimeException("Token已过期", e);
        } catch (MalformedJwtException | SignatureException e) {
            throw new RuntimeException("Token无效或签名错误", e);
        }
    }

    // 【可选】从token中提取账号
    public String getAccountFromToken(String token, String secret) {
        Claims claims = parseToken(token, secret);
        return claims.get("account", String.class);
    }
    /**
     * 校验Token的有效性（核心方法，匹配你的调用方式）
     * @param token 待验证的JWT token
     * @param secret 密钥字符串（≥32字符）
     * @return 验证通过返回true，失败抛出异常
     * @throws WeakKeyException 密钥长度不足
     * @throws ExpiredJwtException token过期
     * @throws SignatureException 签名错误
     * @throws MalformedJwtException token格式错误
     */
    public boolean checkToken(String token, String secret) {
        try {
            // 1. 转换并校验密钥
            SecretKey secretKey = getValidSecretKey(secret);

            // 2. 解析token（解析过程就是验证过程：签名、过期时间、格式都会校验）
            Jwts.parserBuilder()
                    .setSigningKey(secretKey) // 设置验证密钥
                    .build()
                    .parseClaimsJws(token); // 解析token，失败会抛对应异常

            // 3. 解析成功=验证通过
            return true;
        } catch (ExpiredJwtException e) {
            // Token已过期（可自定义异常或返回false）
            throw new RuntimeException("Token已过期", e);
        } catch (SignatureException e) {
            // 签名错误（密钥不匹配或token被篡改）
            throw new RuntimeException("Token签名错误", e);
        } catch (MalformedJwtException e) {
            // Token格式错误（不是有效的JWT格式）
            throw new RuntimeException("Token格式错误", e);
        } catch (UnsupportedJwtException e) {
            // 不支持的JWT算法/格式
            throw new RuntimeException("不支持的Token格式", e);
        } catch (IllegalArgumentException e) {
            // Token为空或密钥为空
            throw new RuntimeException("Token或密钥不能为空", e);
        }
    }

    public String getSecret(String secret) {
        if (secret == null || secret.length() < 32) {
            throw new WeakKeyException("密钥长度必须≥32个字符（256位），当前长度：" + (secret == null ? 0 : secret.length()));
        }
        return secret;
    }

}