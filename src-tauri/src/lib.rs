// Learn more about Tauri commands at https://tauri.app/develop/calling-rust/
use jsonwebtoken::{encode, EncodingKey, Header};
use serde::{Deserialize, Serialize};
use chrono::{Utc, Duration};

// JWT Claims 结构体
#[derive(Debug, Serialize, Deserialize)]
struct Claims {
    sub: String,    // 用户ID
    exp: usize,     // 过期时间
    iat: usize,     // 签发时间
}

#[tauri::command]
fn greet(name: &str) -> String {
    format!("Hello, {}! You've been greeted from Rust!", name)
}

// JWT 生成命令
#[tauri::command]
fn generate_jwt(user_id: String) -> Result<String, String> {
    // 设置过期时间（24小时）
    let expiration = Utc::now()
        .checked_add_signed(Duration::hours(24))
        .expect("valid timestamp")
        .timestamp() as usize;

    let claims = Claims {
        sub: user_id,
        exp: expiration,
        iat: Utc::now().timestamp() as usize,
    };

    // 使用一个简单的密钥（在生产环境中应该使用安全的密钥）
    let secret = "your-secret-key".as_bytes();
    
    match encode(&Header::default(), &claims, &EncodingKey::from_secret(secret)) {
        Ok(token) => Ok(token),
        Err(e) => Err(format!("Failed to generate JWT: {}", e)),
    }
}

// JWT 验证命令
#[tauri::command]
fn verify_jwt(token: String) -> Result<String, String> {
    use jsonwebtoken::{decode, DecodingKey, Validation};
    
    let secret = "your-secret-key".as_bytes();
    let validation = Validation::default();
    
    match decode::<Claims>(&token, &DecodingKey::from_secret(secret), &validation) {
        Ok(token_data) => Ok(token_data.claims.sub),
        Err(e) => Err(format!("Invalid token: {}", e)),
    }
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_http::init())
        .plugin(tauri_plugin_opener::init())
        .invoke_handler(tauri::generate_handler![greet, generate_jwt, verify_jwt])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
