// JWT 使用示例
import {
  generateJWT,
  verifyJWT,
  storeJWT,
  getStoredJWT,
  hasValidJWT,
  getJWTExpirationTime,
  parseJWT
} from '../utils/jwt';

/**
 * JWT 功能使用示例
 */
export async function demonstrateJWT() {
  console.log('=== JWT 功能演示 ===');

  try {
    // 1. 生成JWT令牌
    const userId = 'user-12345';
    console.log('生成JWT令牌...');
    const token = await generateJWT(userId);
    console.log('生成的JWT令牌:', token);

    // 2. 验证JWT令牌
    console.log('\n验证JWT令牌...');
    const verifiedUserId = await verifyJWT(token);
    console.log('验证成功，用户ID:', verifiedUserId);

    // 3. 存储和获取JWT
    console.log('\n存储JWT令牌...');
    storeJWT(token);
    const storedToken = getStoredJWT();
    console.log('存储的令牌:', storedToken === token ? '匹配成功' : '匹配失败');

    // 4. 检查令牌有效性
    console.log('\n检查令牌有效性...');
    const isValid = await hasValidJWT();
    console.log('令牌是否有效:', isValid);

    // 5. 解析JWT内容（不验证签名）
    console.log('\n解析JWT内容...');
    const payload = parseJWT(token);
    console.log('JWT Payload:', {
      userId: payload.sub,
      issuedAt: new Date(payload.iat * 1000).toLocaleString(),
      expiresAt: new Date(payload.exp * 1000).toLocaleString(),
    });

    // 6. 检查过期时间
    const remainingTime = getJWTExpirationTime(token);
    console.log('令牌剩余有效时间:', Math.floor(remainingTime / 3600), '小时');

    return {
      success: true,
      token,
      userId: verifiedUserId,
      expiresIn: remainingTime
    };

  } catch (error) {
    console.error('JWT演示失败:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : String(error)
    };
  }
}


// 导出演示函数
export default demonstrateJWT;