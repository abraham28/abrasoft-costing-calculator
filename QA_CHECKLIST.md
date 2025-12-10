# QA Checklist: Company-User Many-to-Many Relationship Migration

This checklist covers all areas that need to be tested after the frontend migration to support the new many-to-many relationship between users and companies.

---

## 1. Company Creation (Company Lobby)

### Test Case 1.1: Create Company with Required Fields Only
**Steps:**
1. Navigate to `/company/lobby` (or be redirected there if no company)
2. Fill in only "Company Name" and "Company Description"
3. Leave Address, TIN, and VAT Status empty
4. Click "Create Company"

**Expected Behavior:**
- ✅ Company is created successfully
- ✅ Success toast message appears
- ✅ User is redirected to dashboard
- ✅ User is automatically set as the owner of the company
- ✅ User is automatically linked to the company
- ✅ Company appears in `/companies` page with `owned: true`

---

### Test Case 1.2: Create Company with All Fields
**Steps:**
1. Navigate to `/company/lobby`
2. Fill in all fields:
   - Company Name: "Test Company"
   - Company Description: "Test Description"
   - Address: "123 Main St, City, Country"
   - TIN: "123456789"
   - VAT Status: "VAT Registered"
3. Click "Create Company"

**Expected Behavior:**
- ✅ Company is created with all fields
- ✅ All fields are saved correctly
- ✅ Success toast appears
- ✅ Redirect to dashboard works
- ✅ All fields display correctly on `/companies` page

---

### Test Case 1.3: Create Company Form Validation
**Steps:**
1. Navigate to `/company/lobby`
2. Try to submit form with empty Company Name
3. Try to submit form with empty Company Description
4. Try to submit form with only whitespace in required fields

**Expected Behavior:**
- ✅ Form validation prevents submission
- ✅ Error messages appear for required fields
- ✅ Optional fields (Address, TIN, VAT Status) can be left empty
- ✅ Submit button is disabled when required fields are empty

---

## 2. Companies List Page (`/companies`)

### Test Case 2.1: View Companies List
**Steps:**
1. Navigate to `/companies` from sidebar or header dropdown
2. Wait for companies to load

**Expected Behavior:**
- ✅ Page loads without errors
- ✅ All companies user is linked to are displayed
- ✅ Table shows columns: Name, Description, Address, TIN, VAT Status, Ownership, Created At
- ✅ Companies owned by user show "Owner" badge (green)
- ✅ Companies user is member of show "Member" badge (gray)
- ✅ Empty fields show "-" placeholder
- ✅ Loading skeleton appears during initial load
- ✅ Cached data displays immediately if available

---

### Test Case 2.2: Search Functionality
**Steps:**
1. Navigate to `/companies`
2. Enter search query in search box
3. Try searching by:
   - Company name
   - Description
   - Address
   - TIN
   - VAT Status

**Expected Behavior:**
- ✅ Search filters companies in real-time
- ✅ Search is case-insensitive
- ✅ Search works across all fields (name, description, address, TIN, VAT Status)
- ✅ Empty state message appears when no matches found
- ✅ Pagination resets to page 1 when search query changes

---

### Test Case 2.3: Pagination
**Steps:**
1. Navigate to `/companies`
2. If more than 10 companies exist, test pagination
3. Change page size (10, 25, 50, 100)
4. Navigate between pages

**Expected Behavior:**
- ✅ Pagination controls appear when more companies than page size
- ✅ Page size changes work correctly
- ✅ Page navigation works correctly
- ✅ Current page resets when page size changes
- ✅ Correct number of companies displayed per page

---

### Test Case 2.4: Refresh Functionality
**Steps:**
1. Navigate to `/companies`
2. Click refresh button
3. Observe loading state

**Expected Behavior:**
- ✅ Refresh button shows loading state
- ✅ Data is refetched from API
- ✅ Cache is updated with fresh data
- ✅ Loading overlay appears (not full page loading)
- ✅ Header remains visible during refresh

---

### Test Case 2.5: Empty State
**Steps:**
1. Log in as a user with no companies linked
2. Navigate to `/companies`

**Expected Behavior:**
- ✅ Empty state message appears: "No companies found. You are not linked to any companies yet."
- ✅ Building2 icon is displayed
- ✅ No table is shown
- ✅ No errors in console

---

### Test Case 2.6: Error Handling
**Steps:**
1. Navigate to `/companies`
2. Simulate network error (disable network or block API)
3. Observe error state
4. Click "Retry" button

**Expected Behavior:**
- ✅ Error message is displayed
- ✅ Retry button appears
- ✅ Retry button refetches data
- ✅ Error toast notification appears
- ✅ User-friendly error message is shown

---

### Test Case 2.7: Cache Behavior
**Steps:**
1. Navigate to `/companies` (first visit)
2. Wait for data to load
3. Navigate away and come back within 5 minutes
4. Navigate away and come back after 5 minutes

**Expected Behavior:**
- ✅ On first visit, data is fetched from API
- ✅ Data is cached in localStorage (encrypted)
- ✅ Within 5 minutes, cached data displays immediately
- ✅ After 5 minutes, cache expires and fresh data is fetched
- ✅ Loading state shows correctly in both scenarios

---

## 3. Multiple Company Access

### Test Case 3.1: User Linked to Multiple Companies
**Steps:**
1. As a company owner, link a user to your company
2. As that user, create another company (or be linked to another)
3. Navigate to `/companies` as that user

**Expected Behavior:**
- ✅ All companies user is linked to appear in the list
- ✅ Companies owned by user show "Owner" badge
- ✅ Companies user is member of show "Member" badge
- ✅ All companies are searchable and filterable
- ✅ User can see all their companies in one list

---

### Test Case 3.2: Ownership Display
**Steps:**
1. Create a company (you become owner)
2. Have another user link you to their company (you become member)
3. Navigate to `/companies`

**Expected Behavior:**
- ✅ Your company shows "Owner" badge
- ✅ Company you're member of shows "Member" badge
- ✅ Badges are visually distinct (green vs gray)
- ✅ Ownership status is accurate

---

## 4. Company Data Display

### Test Case 4.1: Display All Company Fields
**Steps:**
1. Create a company with all fields populated
2. Navigate to `/companies`
3. Verify all fields display correctly

**Expected Behavior:**
- ✅ Name displays correctly
- ✅ Description displays correctly
- ✅ Address displays correctly (or "-" if empty)
- ✅ TIN displays correctly (or "-" if empty)
- ✅ VAT Status displays correctly (or "-" if empty)
- ✅ Created At displays in readable format (e.g., "Jan 15, 2024")
- ✅ Ownership badge displays correctly

---

### Test Case 4.2: Display Partial Company Data
**Steps:**
1. Create a company with only required fields
2. Navigate to `/companies`
3. Verify optional fields show "-"

**Expected Behavior:**
- ✅ Required fields (name, description) display correctly
- ✅ Optional fields (address, TIN, VAT Status) show "-" placeholder
- ✅ No errors or undefined values displayed
- ✅ Table layout remains consistent

---

## 5. Navigation and Integration

### Test Case 5.1: Sidebar Navigation
**Steps:**
1. Open sidebar
2. Navigate to Account section
3. Click "Companies" link

**Expected Behavior:**
- ✅ Companies link appears in Account section
- ✅ Link is between "View Profile" and "Logout"
- ✅ Building2 icon is displayed
- ✅ Clicking navigates to `/companies`
- ✅ Sidebar closes after navigation

---

### Test Case 5.2: Header Profile Dropdown
**Steps:**
1. Click profile icon in header
2. Click "Companies" in dropdown menu

**Expected Behavior:**
- ✅ Companies option appears in dropdown
- ✅ Building2 icon is displayed
- ✅ Clicking navigates to `/companies`
- ✅ Dropdown closes after navigation
- ✅ Positioned between "View Profile" and "Logout"

---

## 6. TypeScript and Type Safety

### Test Case 6.1: Type Checking
**Steps:**
1. Run `npm run typecheck`
2. Verify no TypeScript errors

**Expected Behavior:**
- ✅ No TypeScript compilation errors
- ✅ All types are correctly defined
- ✅ CompanyWithOwnership type is used for `/my-companies` response
- ✅ Company type includes new fields (owner, address, tin, vatStatus)
- ✅ CreateCompanyRequest includes optional fields

---

## 7. API Integration

### Test Case 7.1: Create Company API Call
**Steps:**
1. Open browser DevTools Network tab
2. Create a company with all fields
3. Inspect the POST request to `/company`

**Expected Behavior:**
- ✅ Request includes all provided fields
- ✅ Optional fields are only included if provided (not null/empty)
- ✅ Request body matches CreateCompanyRequest interface
- ✅ Response includes owner object
- ✅ Response includes all new fields

---

### Test Case 7.2: Get Companies API Call
**Steps:**
1. Open browser DevTools Network tab
2. Navigate to `/companies`
3. Inspect the GET request to `/company/my-companies`

**Expected Behavior:**
- ✅ Request is made to correct endpoint
- ✅ No companyId query parameter is included
- ✅ Response includes `owned` field for each company
- ✅ Response includes all new fields (address, tin, vatStatus)
- ✅ Response is an array of CompanyWithOwnership objects

---

## 8. Edge Cases and Error Scenarios

### Test Case 8.1: Network Failure During Creation
**Steps:**
1. Disable network connection
2. Try to create a company
3. Re-enable network
4. Try again

**Expected Behavior:**
- ✅ Error message is displayed
- ✅ Error toast appears
- ✅ Form remains filled (data not lost)
- ✅ User can retry after network is restored
- ✅ No data corruption

---

### Test Case 8.2: Large Data Sets
**Steps:**
1. As a user, be linked to 50+ companies
2. Navigate to `/companies`
3. Test pagination and search

**Expected Behavior:**
- ✅ All companies load correctly
- ✅ Pagination works with large datasets
- ✅ Search performance is acceptable
- ✅ No memory leaks or performance issues
- ✅ Cache handles large datasets correctly

---

### Test Case 8.3: Special Characters in Fields
**Steps:**
1. Create company with special characters:
   - Name: "Company & Co. (Ltd.)"
   - Description: "Description with <tags> and 'quotes'"
   - Address: "123 Main St, Suite #100"
   - TIN: "TIN-123-456"
   - VAT Status: "VAT Registered (EU)"

**Expected Behavior:**
- ✅ All special characters are saved correctly
- ✅ All special characters display correctly
- ✅ No HTML injection or XSS issues
- ✅ Search works with special characters
- ✅ Data persists correctly

---

## 9. Responsive Design

### Test Case 9.1: Mobile View
**Steps:**
1. Resize browser to mobile width (< 768px)
2. Navigate to `/companies`
3. Test all functionality

**Expected Behavior:**
- ✅ Table is horizontally scrollable
- ✅ All columns are accessible
- ✅ Search input is full width
- ✅ Pagination is usable
- ✅ Refresh button is accessible
- ✅ Layout is responsive and readable

---

### Test Case 9.2: Tablet View
**Steps:**
1. Resize browser to tablet width (768px - 1024px)
2. Navigate to `/companies`
3. Test all functionality

**Expected Behavior:**
- ✅ Layout adapts appropriately
- ✅ All features are accessible
- ✅ Table is readable
- ✅ No horizontal scrolling issues

---

## 10. Browser Compatibility

### Test Case 10.1: Cross-Browser Testing
**Steps:**
1. Test in Chrome
2. Test in Firefox
3. Test in Safari
4. Test in Edge

**Expected Behavior:**
- ✅ All browsers display correctly
- ✅ All functionality works in all browsers
- ✅ localStorage caching works in all browsers
- ✅ No browser-specific errors
- ✅ Consistent behavior across browsers

---

## 11. Performance

### Test Case 11.1: Initial Load Performance
**Steps:**
1. Clear cache and localStorage
2. Navigate to `/companies`
3. Measure load time

**Expected Behavior:**
- ✅ Initial load completes within reasonable time (< 2 seconds)
- ✅ Loading skeleton appears immediately
- ✅ No blocking operations
- ✅ Smooth user experience

---

### Test Case 11.2: Cached Load Performance
**Steps:**
1. Load `/companies` once (cache is created)
2. Navigate away
3. Navigate back within 5 minutes
4. Measure load time

**Expected Behavior:**
- ✅ Cached data displays almost instantly (< 100ms)
- ✅ No API call is made (check Network tab)
- ✅ Smooth transition
- ✅ User sees data immediately

---

## 12. Data Integrity

### Test Case 12.1: Data Persistence
**Steps:**
1. Create a company with all fields
2. Navigate to `/companies`
3. Refresh the page
4. Verify data is still correct

**Expected Behavior:**
- ✅ All data persists correctly
- ✅ No data loss on refresh
- ✅ Cache is updated correctly
- ✅ API returns correct data

---

### Test Case 12.2: Cache Invalidation
**Steps:**
1. Load `/companies` (cache is created)
2. Wait 5+ minutes
3. Navigate back to `/companies`

**Expected Behavior:**
- ✅ Cache expires after 5 minutes
- ✅ Fresh data is fetched from API
- ✅ New cache is created
- ✅ No stale data is displayed

---

## 13. Accessibility

### Test Case 13.1: Keyboard Navigation
**Steps:**
1. Navigate to `/companies` using only keyboard
2. Tab through all interactive elements
3. Use Enter/Space to activate buttons

**Expected Behavior:**
- ✅ All elements are keyboard accessible
- ✅ Focus indicators are visible
- ✅ Tab order is logical
- ✅ All actions can be performed via keyboard

---

### Test Case 13.2: Screen Reader Compatibility
**Steps:**
1. Enable screen reader (NVDA/JAWS/VoiceOver)
2. Navigate to `/companies`
3. Verify all content is announced correctly

**Expected Behavior:**
- ✅ Table headers are announced
- ✅ Company data is read correctly
- ✅ Buttons have proper labels
- ✅ Search input is properly labeled
- ✅ Empty states are announced

---

## 14. Integration with Existing Features

### Test Case 14.1: Company Selection (if applicable)
**Steps:**
1. As a user with multiple companies
2. Test any company selection/switching functionality
3. Verify correct company context is used

**Expected Behavior:**
- ✅ Company selection works correctly
- ✅ Correct company context is maintained
- ✅ API calls use correct companyId
- ✅ No conflicts with multiple company access

---

### Test Case 14.2: User Profile Display
**Steps:**
1. Navigate to user profile page
2. Verify company information display (if any)

**Expected Behavior:**
- ✅ Profile page loads without errors
- ✅ Company information (if displayed) shows correctly
- ✅ No errors related to removed `user.company` field
- ✅ Profile page functions normally

---

## 15. Security

### Test Case 15.1: Data Encryption
**Steps:**
1. Create companies and view `/companies` page
2. Open browser DevTools
3. Check localStorage

**Expected Behavior:**
- ✅ Cached company data is encrypted in localStorage
- ✅ No plaintext sensitive data visible
- ✅ Encryption keys are secure
- ✅ Data cannot be easily read from localStorage

---

### Test Case 15.2: Authorization
**Steps:**
1. As a company owner, verify you can see your company
2. As a company member, verify you can see the company
3. As a non-linked user, verify you cannot see the company

**Expected Behavior:**
- ✅ Users only see companies they're linked to
- ✅ API returns 403 for unauthorized access
- ✅ Frontend handles authorization errors gracefully
- ✅ No data leakage between users

---

## Summary Checklist

Before marking migration as complete, verify:

- [ ] All TypeScript types are updated and correct
- [ ] All API service methods support new fields
- [ ] Company creation form includes optional fields
- [ ] Companies list displays all new fields
- [ ] Ownership badges display correctly
- [ ] Search works across all fields
- [ ] Caching works correctly
- [ ] Error handling is robust
- [ ] No console errors
- [ ] No TypeScript errors
- [ ] All navigation links work
- [ ] Responsive design works
- [ ] Cross-browser compatibility verified
- [ ] Performance is acceptable
- [ ] Data integrity maintained
- [ ] Security measures in place

---

## 16. UserProfile Structure Updates

### Test Case 16.1: UserProfile Companies Array
**Steps:**
1. Log in and check the user profile response
2. Verify the profile structure matches the new format

**Expected Behavior:**
- ✅ Profile response includes `companies` array (not `company` field)
- ✅ Each company in array has `id`, `name`, and `owned` fields
- ✅ Companies array can be empty `[]` if user has no companies
- ✅ Companies array can contain multiple companies

---

### Test Case 16.2: CompanyGuard with Companies Array
**Steps:**
1. Log in as user with no companies
2. Try to access a protected route (e.g., `/categories`)
3. Log in as user with companies
4. Try to access protected routes

**Expected Behavior:**
- ✅ User with no companies is redirected to `/company/lobby`
- ✅ User with companies can access protected routes
- ✅ CompanyGuard correctly checks `companies` array length
- ✅ No errors related to `profile.company` field

---

### Test Case 16.3: useApiClient Company Selection
**Steps:**
1. Log in as user with multiple companies (some owned, some not)
2. Make API calls that require companyId
3. Check which companyId is used

**Expected Behavior:**
- ✅ `useApiClient` selects a company from the `companies` array
- ✅ Prefers an owned company if available
- ✅ Falls back to first company if no owned company
- ✅ API calls include the correct companyId
- ✅ No errors when making API calls

---

### Test Case 16.4: Profile Page Display
**Steps:**
1. Navigate to `/user/profile`
2. Verify companies are displayed correctly

**Expected Behavior:**
- ✅ All companies in the array are displayed
- ✅ Company names are shown
- ✅ Ownership badges ("Owner") appear for owned companies
- ✅ Multiple companies are listed if user has multiple
- ✅ "No companies assigned" shows if array is empty
- ✅ No errors related to `profile.company` field

---

### Test Case 16.5: Company Lobby with Companies Array
**Steps:**
1. Log in as user with no companies
2. Navigate to `/company/lobby`
3. Create a company
4. Verify redirect behavior

**Expected Behavior:**
- ✅ User with no companies sees lobby page
- ✅ User with companies is redirected away from lobby
- ✅ After creating company, user is redirected to dashboard
- ✅ Polling for invitations checks `companies` array correctly

---

## Known Issues / Notes

- **Company Context Selection**: The `useApiClient` hook currently selects the first owned company (or first company if none owned) from the `companies` array. In the future, you may want to implement explicit company selection/switching functionality to allow users to choose which company context to use.

- **Multiple Company Support**: The frontend now supports users having multiple companies, but there's no UI yet for switching between companies. All API calls use the first owned company (or first company) as the context.

---

**Last Updated:** [Date]
**Tested By:** [Name]
**Status:** [ ] Passed [ ] Failed [ ] In Progress

