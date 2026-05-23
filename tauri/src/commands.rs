#[tauri::command]
pub fn my_custom_command() -> String {
    "Hello Deno!".to_string()
}
