import Foundation
import Combine

@MainActor
class NetworkManager: ObservableObject {
    private let baseURL = "http://localhost:3000/api"
    private let session = URLSession.shared
    
    func fetchFeatures() async throws -> [Feature] {
        guard let url = URL(string: "\(baseURL)/features") else {
            throw NetworkError.invalidURL
        }
        
        let (data, response) = try await session.data(from: url)
        
        guard let httpResponse = response as? HTTPURLResponse,
              httpResponse.statusCode == 200 else {
            throw NetworkError.serverError
        }
        
        return try JSONDecoder().decode([Feature].self, from: data)
    }
    
    func createFeature(title: String, description: String) async throws -> Feature {
        guard let url = URL(string: "\(baseURL)/features") else {
            throw NetworkError.invalidURL
        }
        
        var request = URLRequest(url: url)
        request.httpMethod = "POST"
        request.setValue("application/json", forHTTPHeaderField: "Content-Type")
        
        let requestBody = CreateFeatureRequest(title: title, description: description)
        request.httpBody = try JSONEncoder().encode(requestBody)
        
        let (data, response) = try await session.data(for: request)
        
        guard let httpResponse = response as? HTTPURLResponse,
              httpResponse.statusCode == 201 else {
            throw NetworkError.serverError
        }
        
        return try JSONDecoder().decode(Feature.self, from: data)
    }
    
    func voteForFeature(id: Int) async throws -> Feature {
        guard let url = URL(string: "\(baseURL)/features/\(id)/vote") else {
            throw NetworkError.invalidURL
        }
        
        var request = URLRequest(url: url)
        request.httpMethod = "POST"
        
        let (data, response) = try await session.data(for: request)
        
        guard let httpResponse = response as? HTTPURLResponse,
              httpResponse.statusCode == 200 else {
            throw NetworkError.serverError
        }
        
        return try JSONDecoder().decode(Feature.self, from: data)
    }
}

enum NetworkError: Error, LocalizedError {
    case invalidURL
    case serverError
    case decodingError
    
    var errorDescription: String? {
        switch self {
        case .invalidURL:
            return "Invalid URL"
        case .serverError:
            return "Server error occurred"
        case .decodingError:
            return "Failed to decode response"
        }
    }
}