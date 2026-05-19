// content.js

/**
 * Main function to initialize the LinkedIn filtering extension
 */
function initLiFriends() {
    // Check if we're on LinkedIn's feed
    if (window.location.hostname === 'www.linkedin.com' && window.location.pathname.startsWith('/feed/')) {
        // Apply filtering when the page loads
        applyFiltering();
        
        // Set up mutation observer for dynamic content
        setupMutationObserver();
    }
}

/**
 * Apply filtering logic to hide non-first-degree posts
 */
function applyFiltering() {
    // Get the main feed container
    const feedContainer = document.querySelector('[data-testid="mainFeed"]');
    
    if (!feedContainer) {
        console.warn('Main feed container not found');
        return;
    }
    
    // Get all child elements that represent posts
    const postElements = feedContainer.children;
    
    // Process each post element, skipping the first two (navigation controls)
    for (let i = 2; i < postElements.length; i++) {
        const post = postElements[i];
        
        // Apply filtering to post elements (skip first two navigation elements)
        if (isFirstDegreePost(post) || isSelfPost(post)) {
            showPost(post);
        } else {
            hidePost(post);
        }
    }
}

/**
 * Check if a post is from a first-degree connection
 * @param {Element} post - The post element to check
 * @returns {boolean} - True if post is from first-degree connection
 */
function isFirstDegreePost(post) {
    if (!post) return false;
    
    // Check if this post contains any child div with aria-label ending in "1st"
    const firstDegreeIndicator = post.querySelector('div[aria-label$="1st"]');
    
    // Debug information
    if (firstDegreeIndicator) {
        console.log("Found first-degree indicator:", firstDegreeIndicator.getAttribute('aria-label'));
    }
    
    return !!firstDegreeIndicator;
}

/**
 * Check if a post is your own post
 * @param {Element} post - The post element to check
 * @returns {boolean} - True if post is your own
 */
function isSelfPost(post) {
    if (!post) return false;
    
    // Check if this post contains any child div with aria-label ending in "You"
    const selfPostIndicator = post.querySelector('div[aria-label$="You"]');
    
    // Debug information
    if (selfPostIndicator) {
        console.log("Found self-post indicator:", selfPostIndicator.getAttribute('aria-label'));
    }
    
    return !!selfPostIndicator;
}

/**
 * Show a post by removing display:none
 * @param {Element} post - The post element to show
 */
function showPost(post) {
    if (post) {
        post.style.display = 'block';
    }
}

/**
 * Hide a post by setting display:none
 * @param {Element} post - The post element to hide
 */
function hidePost(post) {
    if (post) {
        post.style.display = 'none';
    }
}

/**
 * Set up mutation observer to handle dynamically loaded content
 */
function setupMutationObserver() {
    const observer = new MutationObserver(function(mutations) {
        mutations.forEach(function(mutation) {
            if (mutation.type === 'childList' && mutation.addedNodes.length > 0) {
                // Delay the filtering to allow new content to render completely
                setTimeout(applyFiltering, 500);
            }
        });
    });
    
    // Start observing
    observer.observe(document.body, {
        childList: true,
        subtree: true
    });
}

/**
 * Unit tests for the filtering functions
 */
function runTests() {
    console.log("Running LiFriends tests...");
    
    try {
        // Test isFirstDegreePost with a mock setup
        const mockPost = document.createElement('div');
        
        // Test 1: Empty post should not be first degree or self
        const result1 = isFirstDegreeOrSelfPost(mockPost);
        console.assert(result1 === false, "Empty post should not be first degree or self");
        
        console.log("✓ All tests completed successfully");
    } catch (error) {
        console.error("Test execution failed:", error);
    }
}

// Initialize the extension when the script loads
initLiFriends();

// Run tests if in development mode
// Uncomment the line below for debugging
// runTests();