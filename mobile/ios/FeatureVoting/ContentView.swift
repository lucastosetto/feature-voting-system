import SwiftUI

struct ContentView: View {
    @StateObject private var networkManager = NetworkManager()
    
    var body: some View {
        NavigationView {
            FeatureListView()
                .environmentObject(networkManager)
        }
    }
}

#Preview {
    ContentView()
}