import SwiftUI

struct FeatureListView: View {
    @EnvironmentObject var networkManager: NetworkManager
    @State private var features: [Feature] = []
    @State private var isLoading = false
    @State private var errorMessage: String?
    @State private var showingAddFeature = false
    
    var body: some View {
        NavigationView {
            VStack {
                if isLoading {
                    ProgressView("Loading features...")
                        .frame(maxWidth: .infinity, maxHeight: .infinity)
                } else if features.isEmpty {
                    VStack(spacing: 20) {
                        Image(systemName: "lightbulb")
                            .font(.system(size: 60))
                            .foregroundColor(.gray)
                        Text("No features yet")
                            .font(.title2)
                            .foregroundColor(.gray)
                        Text("Be the first to suggest a feature!")
                            .foregroundColor(.secondary)
                    }
                    .frame(maxWidth: .infinity, maxHeight: .infinity)
                } else {
                    List {
                        ForEach(features) { feature in
                            FeatureRowView(feature: feature) {
                                await voteForFeature(feature.id)
                            }
                        }
                    }
                    .refreshable {
                        await loadFeatures()
                    }
                }
                
                if let errorMessage = errorMessage {
                    Text(errorMessage)
                        .foregroundColor(.red)
                        .padding()
                }
            }
            .navigationTitle("Feature Voting")
            .navigationBarTitleDisplayMode(.large)
            .toolbar {
                ToolbarItem(placement: .navigationBarTrailing) {
                    Button {
                        showingAddFeature = true
                    } label: {
                        Image(systemName: "plus")
                    }
                }
            }
            .sheet(isPresented: $showingAddFeature) {
                AddFeatureView { title, description in
                    await createFeature(title: title, description: description)
                }
                .environmentObject(networkManager)
            }
        }
        .task {
            await loadFeatures()
        }
    }
    
    private func loadFeatures() async {
        isLoading = true
        errorMessage = nil
        
        do {
            features = try await networkManager.fetchFeatures()
        } catch {
            errorMessage = "Failed to load features: \(error.localizedDescription)"
        }
        
        isLoading = false
    }
    
    private func voteForFeature(_ id: Int) async {
        do {
            let updatedFeature = try await networkManager.voteForFeature(id: id)
            if let index = features.firstIndex(where: { $0.id == id }) {
                features[index] = updatedFeature
            }
            // Re-sort features by votes
            features.sort { $0.votes > $1.votes }
        } catch {
            errorMessage = "Failed to vote: \(error.localizedDescription)"
        }
    }
    
    private func createFeature(title: String, description: String) async {
        do {
            let newFeature = try await networkManager.createFeature(title: title, description: description)
            features.insert(newFeature, at: 0)
            showingAddFeature = false
        } catch {
            errorMessage = "Failed to create feature: \(error.localizedDescription)"
        }
    }
}

struct FeatureRowView: View {
    let feature: Feature
    let onVote: () async -> Void
    
    var body: some View {
        VStack(alignment: .leading, spacing: 8) {
            HStack {
                VStack(alignment: .leading, spacing: 4) {
                    Text(feature.title)
                        .font(.headline)
                    
                    if let description = feature.description, !description.isEmpty {
                        Text(description)
                            .font(.body)
                            .foregroundColor(.secondary)
                    }
                }
                
                Spacer()
                
                Button {
                    Task {
                        await onVote()
                    }
                } label: {
                    VStack(spacing: 4) {
                        Image(systemName: "arrow.up.circle.fill")
                            .font(.title2)
                        Text("\(feature.votes)")
                            .font(.caption)
                            .fontWeight(.semibold)
                    }
                }
                .buttonStyle(.plain)
                .foregroundColor(.blue)
            }
        }
        .padding(.vertical, 4)
    }
}

#Preview {
    FeatureListView()
        .environmentObject(NetworkManager())
}