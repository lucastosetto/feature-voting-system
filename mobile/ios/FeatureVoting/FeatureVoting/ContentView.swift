//
//  ContentView.swift
//  FeatureVoting
//
//  Created by Lucas Tosetto Morvillo on 08/08/25.
//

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
