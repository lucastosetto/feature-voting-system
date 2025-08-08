//
//  FeatureVotingTests.swift
//  FeatureVotingTests
//
//  Created by Lucas Tosetto Morvillo on 08/08/25.
//

import Testing
import Foundation
@testable import FeatureVoting

struct FeatureVotingTests {

    @Test func testFeatureModelDecoding() async throws {
        let json = """
        {
            "id": 1,
            "title": "Dark Mode",
            "description": "Add dark theme support",
            "votes": 5,
            "created_at": "2023-01-01T12:00:00Z"
        }
        """
        
        let data = json.data(using: .utf8)!
        let decoder = JSONDecoder()
        
        let feature = try decoder.decode(Feature.self, from: data)
        
        #expect(feature.id == 1)
        #expect(feature.title == "Dark Mode")
        #expect(feature.description == "Add dark theme support")
        #expect(feature.votes == 5)
        #expect(feature.createdAt == "2023-01-01T12:00:00Z")
    }
    
    @Test func testFeatureModelDecodingWithNullDescription() async throws {
        let json = """
        {
            "id": 2,
            "title": "Test Feature",
            "description": null,
            "votes": 0,
            "created_at": "2023-01-01T12:00:00Z"
        }
        """
        
        let data = json.data(using: .utf8)!
        let decoder = JSONDecoder()
        
        let feature = try decoder.decode(Feature.self, from: data)
        
        #expect(feature.id == 2)
        #expect(feature.title == "Test Feature")
        #expect(feature.description == nil)
        #expect(feature.votes == 0)
    }
    
    @Test func testCreateFeatureRequestEncoding() async throws {
        let request = CreateFeatureRequest(
            title: "New Feature",
            description: "Feature description"
        )
        
        let encoder = JSONEncoder()
        let data = try encoder.encode(request)
        
        let json = String(data: data, encoding: .utf8)!
        #expect(json.contains("New Feature"))
        #expect(json.contains("Feature description"))
    }

}

struct NetworkManagerTests {
    
    @Test func testNetworkErrorDescriptions() async throws {
        #expect(NetworkError.invalidURL.localizedDescription == "Invalid URL")
        #expect(NetworkError.serverError.localizedDescription == "Server error occurred")
        #expect(NetworkError.decodingError.localizedDescription == "Failed to decode response")
    }
    
    // Note: These tests would require a mock server or dependency injection
    // for proper unit testing. For now, we focus on model testing and error handling.
}
