import SwiftUI

struct AddFeatureView: View {
    @Environment(\.dismiss) private var dismiss
    @EnvironmentObject var networkManager: NetworkManager
    
    @State private var title = ""
    @State private var description = ""
    @State private var isSubmitting = false
    @State private var errorMessage: String?
    
    let onSubmit: (String, String) async -> Void
    
    var body: some View {
        NavigationView {
            Form {
                Section(header: Text("Feature Details")) {
                    TextField("Feature title", text: $title)
                        .textFieldStyle(.roundedBorder)
                    
                    TextField("Description (optional)", text: $description, axis: .vertical)
                        .textFieldStyle(.roundedBorder)
                        .lineLimit(3...6)
                }
                
                if let errorMessage = errorMessage {
                    Section {
                        Text(errorMessage)
                            .foregroundColor(.red)
                    }
                }
                
                Section {
                    Button {
                        Task {
                            await submitFeature()
                        }
                    } label: {
                        if isSubmitting {
                            HStack {
                                ProgressView()
                                    .scaleEffect(0.8)
                                Text("Creating...")
                            }
                        } else {
                            Text("Create Feature")
                        }
                    }
                    .disabled(title.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty || isSubmitting)
                }
            }
            .navigationTitle("New Feature")
            .navigationBarTitleDisplayMode(.inline)
            .navigationBarBackButtonHidden(isSubmitting)
            .toolbar {
                ToolbarItem(placement: .navigationBarLeading) {
                    Button("Cancel") {
                        dismiss()
                    }
                    .disabled(isSubmitting)
                }
            }
        }
    }
    
    private func submitFeature() async {
        guard !title.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty else {
            return
        }
        
        isSubmitting = true
        errorMessage = nil
        
        await onSubmit(title.trimmingCharacters(in: .whitespacesAndNewlines), 
                      description.trimmingCharacters(in: .whitespacesAndNewlines))
        
        isSubmitting = false
    }
}

#Preview {
    AddFeatureView { _, _ in
        // Preview action
    }
    .environmentObject(NetworkManager())
}