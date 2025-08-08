//
//  FeatureVotingUITests.swift
//  FeatureVotingUITests
//
//  Created by Lucas Tosetto Morvillo on 08/08/25.
//

import XCTest

final class FeatureVotingUITests: XCTestCase {
    
    var app: XCUIApplication!

    override func setUpWithError() throws {
        continueAfterFailure = false
        app = XCUIApplication()
        app.launch()
    }

    override func tearDownWithError() throws {
        app = nil
    }

    @MainActor
    func testAppLaunchAndInitialState() throws {
        // Test that app launches and shows initial empty state
        XCTAssertTrue(app.navigationBars["Feature Voting"].exists, "App should show Feature Voting navigation title")
        
        // Should show empty state message
        let emptyStateText = app.staticTexts["No features yet"]
        XCTAssertTrue(emptyStateText.exists, "Should show 'No features yet' message when empty")
        
        let encouragementText = app.staticTexts["Be the first to suggest a feature!"]
        XCTAssertTrue(encouragementText.exists, "Should show encouragement message")
        
        // Should show lightbulb icon (system image)
        let lightbulbImage = app.images["lightbulb"]
        XCTAssertTrue(lightbulbImage.exists, "Should show lightbulb icon in empty state")
        
        // Should have plus button in navigation bar
        let addButton = app.navigationBars.buttons["plus"]
        XCTAssertTrue(addButton.exists, "Should have plus button in navigation bar")
    }
    
    @MainActor 
    func testAddFeatureFlow() throws {
        // Tap the plus button to open add feature sheet
        let addButton = app.navigationBars.buttons["plus"]
        addButton.tap()
        
        // Should show "New Feature" sheet
        let newFeatureNavBar = app.navigationBars["New Feature"]
        XCTAssertTrue(newFeatureNavBar.waitForExistence(timeout: 2), "Should show New Feature sheet")
        
        // Should have Cancel button
        let cancelButton = app.buttons["Cancel"]
        XCTAssertTrue(cancelButton.exists, "Should have Cancel button")
        
        // Should have title text field
        let titleField = app.textFields["Feature title"]
        XCTAssertTrue(titleField.exists, "Should have title text field")
        
        // Should have description text field
        let descriptionField = app.textFields["Description (optional)"]
        XCTAssertTrue(descriptionField.exists, "Should have description text field")
        
        // Should have Create Feature button (initially disabled)
        let createButton = app.buttons["Create Feature"]
        XCTAssertTrue(createButton.exists, "Should have Create Feature button")
        XCTAssertFalse(createButton.isEnabled, "Create button should be disabled when title is empty")
        
        // Enter feature title
        titleField.tap()
        titleField.typeText("Dark Mode")
        
        // Create button should now be enabled
        XCTAssertTrue(createButton.isEnabled, "Create button should be enabled when title is provided")
        
        // Enter description
        descriptionField.tap()
        descriptionField.typeText("Toggle between light and dark themes")
        
        // Note: In a real test, we'd need a mock server or test backend
        // For UI testing, we can test the form interaction
        
        // Test cancel functionality
        cancelButton.tap()
        
        // Should return to main screen
        XCTAssertTrue(app.navigationBars["Feature Voting"].exists, "Should return to main screen after cancel")
    }
    
    @MainActor
    func testAddFeatureValidation() throws {
        // Open add feature sheet
        app.navigationBars.buttons["plus"].tap()
        
        let titleField = app.textFields["Feature title"]
        let createButton = app.buttons["Create Feature"]
        
        // Test empty title validation
        XCTAssertFalse(createButton.isEnabled, "Create button should be disabled for empty title")
        
        // Test whitespace-only title
        titleField.tap()
        titleField.typeText("   ")
        XCTAssertFalse(createButton.isEnabled, "Create button should be disabled for whitespace-only title")
        
        // Clear and add valid title
        titleField.clearAndEnterText("Valid Feature")
        XCTAssertTrue(createButton.isEnabled, "Create button should be enabled for valid title")
    }
    
    @MainActor
    func testNavigationAndUserInterface() throws {
        // Test navigation bar elements
        let navigationBar = app.navigationBars["Feature Voting"]
        XCTAssertTrue(navigationBar.exists, "Should have Feature Voting navigation bar")
        
        // Test that navigation title is displayed correctly
        XCTAssertTrue(navigationBar.staticTexts["Feature Voting"].exists, "Should display Feature Voting title")
        
        // Test plus button accessibility
        let addButton = app.navigationBars.buttons["plus"]
        XCTAssertTrue(addButton.exists, "Should have accessible plus button")
        XCTAssertTrue(addButton.isEnabled, "Plus button should be enabled")
    }
    
    @MainActor
    func testLaunchPerformance() throws {
        // This measures how long it takes to launch your application.
        measure(metrics: [XCTApplicationLaunchMetric()]) {
            XCUIApplication().launch()
        }
    }
    
    // Helper method for UI testing
    @MainActor
    func testPullToRefreshGesture() throws {
        // Note: This test would work better with actual data
        // We can test that the pull-to-refresh gesture is available
        
        let featureList = app.scrollViews.firstMatch
        if featureList.exists {
            // Perform pull-to-refresh gesture
            let start = featureList.coordinate(withNormalizedOffset: CGVector(dx: 0.5, dy: 0.2))
            let end = featureList.coordinate(withNormalizedOffset: CGVector(dx: 0.5, dy: 0.8))
            start.press(forDuration: 0.1, thenDragTo: end)
        }
        
        // The refresh action would typically show a loading indicator
        // In a real test environment, we'd verify the refresh behavior
    }
}

// Extension to help with UI testing
extension XCUIElement {
    func clearAndEnterText(_ text: String) {
        guard let stringValue = self.value as? String else {
            XCTFail("Tried to clear and enter text into a non string value")
            return
        }
        
        self.tap()
        
        let deleteString = String(repeating: XCUIKeyboardKey.delete.rawValue, count: stringValue.count)
        self.typeText(deleteString)
        self.typeText(text)
    }
}
