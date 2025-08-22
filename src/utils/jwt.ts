// JWT 工具函数
import { invoke } from '@tauri-apps/api/core';

/**
 * 生成JWT令牌
 * @param userId 用户ID
 * @returns JWT令牌字符串
 */
export async function generateJWT(userId: string): Promise<string> {
  try {
    const token = await invoke<string>('generate_jwt', { userId });
    return token;
  } catch (error) {
    console.error('Failed to generate JWT:', error);
    throw new Error(`JWT generation failed: ${error}`);
  }
}

/**
 * 验证JWT令牌
 * @param token JWT令牌
 * @returns 用户ID（如果验证成功）
 */
export async function verifyJWT(token: string): Promise<string> {
  try {
    const userId = await invoke<string>('verify_jwt', { token });
    return userId;
  } catch (error) {
    console.error('Failed to verify JWT:', error);
    throw new Error(`JWT verification failed: ${error}`);
  }
}

/**
 * 从JWT令牌中解析用户信息（不验证签名）
 * @param token JWT令牌
 * @returns 解析后的payload信息
 */
export function parseJWT(token: string): { sub: string; exp: number; iat: number } {
  try {
    const base64Url = token.split('.')[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split('')
        .map(c => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
        .join('')
    );
    
    return JSON.parse(jsonPayload);
  } catch (error) {
    console.error('Failed to parse JWT:', error);
    throw new Error('Invalid JWT token format');
  }
}

/**
 * 检查JWT令牌是否过期
 * @param token JWT令牌
 * @returns 是否过期
 */
export function isJWTExpired(token: string): boolean {
  try {
    const payload = parseJWT(token);
    const currentTime = Math.floor(Date.now() / 1000);
    return payload.exp < currentTime;
  } catch (error) {
    return true; // 如果解析失败，认为已过期
  }
}

/**
 * 获取JWT令牌剩余有效时间（秒）
 * @param token JWT令牌
 * @returns 剩余秒数，如果已过期返回0
 */
export function getJWTExpirationTime(token: string): number {
  try {
    const payload = parseJWT(token);
    const currentTime = Math.floor(Date.now() / 1000);
    return Math.max(0, payload.exp - currentTime);
  } catch (error) {
    return 0;
  }
}

// JWT 存储管理
const JWT_STORAGE_KEY = 'jwt_token';

/**
 * 存储JWT令牌到localStorage
 * @param token JWT令牌
 */
export function storeJWT(token: string): void {
  localStorage.setItem(JWT_STORAGE_KEY, token);
}

/**
 * 从localStorage获取JWT令牌
 * @returns JWT令牌或null
 */
export function getStoredJWT(): string | null {
  return localStorage.getItem(JWT_STORAGE_KEY);
}

/**
 * 清除存储的JWT令牌
 */
export function clearStoredJWT(): void {
  localStorage.removeItem(JWT_STORAGE_KEY);
}

/**
 * 检查是否有有效的JWT令牌
 * @returns 是否有有效令牌
 */
export async function hasValidJWT(): Promise<boolean> {
  const token = getStoredJWT();
  if (!token) return false;
  
  if (isJWTExpired(token)) {
    clearStoredJWT();
    return false;
  }
  
  try {
    await verifyJWT(token);
    return true;
  } catch {
    clearStoredJWT();
    return false;
  }
}