#![cfg_attr(
  all(not(debug_assertions), target_os = "windows"),
  windows_subsystem = "windows"
)]

use tauri::{Manager, State};
use std::sync::{Arc, Mutex};

// App state
pub struct AppState {
  pub user: User,
  pub skills: Vec<Skill>,
  pub posts: Vec<Post>,
}

#[derive(Clone)]
pub struct User {
  pub name: String,
  pub alias: String,
  pub location: String,
  pub university: String,
}

#[derive(Clone)]
pub struct Skill {
  pub id: String,
  pub name: String,
  pub description: String,
  pub active: bool,
}

#[derive(Clone)]
pub struct Post {
  pub id: String,
  pub title: String,
  pub content: String,
  pub author: String,
  pub timestamp: String,
  pub tags: Vec<String>,
}

#[tauri::command]
fn get_user(state: State<AppState>) -> User {
  state.user.clone()
}

#[tauri::command]
fn get_skills(state: State<AppState>) -> Vec<Skill> {
  state.skills.clone()
}

#[tauri::command]
fn execute_skill(state: State<AppState>, skill_id: String, args: String) -> Result<String, String> {
  let skills = state.skills.clone();
  let skill = skills.iter().find(|s| s.id == skill_id);

  match skill {
    Some(s) => Ok(format!("Executing skill: {} with args: {}", s.name, args)),
    None => Err(format!("Skill not found: {}", skill_id)),
  }
}

fn main() {
  tauri::Builder::default()
    .manage(AppState {
      user: User {
        name: "Salman Kabir".to_string(),
        alias: "Rex / Supreme Leader".to_string(),
        location: "Seoul, South Korea".to_string(),
        university: "Sejong University".to_string(),
      },
      skills: vec![
        Skill { id: "browser-automation".to_string(), name: "Browser Automation".to_string(),
               description: "Web scraping, form automation, data extraction".to_string(), active: true },
        Skill { id: "web-search".to_string(), name: "Web Search".to_string(),
               description: "Web browsing, search queries, information retrieval".to_string(), active: true },
        Skill { id: "hub-ui-builder".to_string(), name: "Hub UI Builder".to_string(),
               description: "Build 3D interactive hub interfaces".to_string(), active: true },
        Skill { id: "skill-hunter".to_string(), name: "Skill Hunter".to_string(),
               description: "Find and install Claude Code skills".to_string(), active: true },
      ],
      posts: vec![],
    })
    .invoke_handler(tauri::generate_handler![get_user, get_skills, execute_skill])
    .run(tauri::generate_context!())
    .expect("error while running tauri application");
}