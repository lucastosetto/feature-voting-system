import Foundation

struct Feature: Codable, Identifiable {
    let id: Int
    let title: String
    let description: String?
    let votes: Int
    let created_at: String?
    
    enum CodingKeys: String, CodingKey {
        case id, title, description, votes
        case created_at = "created_at"
    }
}

struct CreateFeatureRequest: Codable {
    let title: String
    let description: String
}

struct APIResponse<T: Codable>: Codable {
    let data: T?
    let error: String?
}