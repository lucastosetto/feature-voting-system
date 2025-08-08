import Foundation

struct Feature: Codable, Identifiable {
    let id: Int
    let title: String
    let description: String?
    let votes: Int
    let createdAt: String?
    
    enum CodingKeys: String, CodingKey {
        case id, title, description, votes
        case createdAt = "created_at"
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