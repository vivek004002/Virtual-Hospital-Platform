# Sidebar and Edit Manager Fix

## Issues Fixed

### 1. Manager Menu Not Expanding

**Problem:** Clicking on "Manager" in sidebar didn't show the dropdown options (Register Manager, Edit My Profile)

**Root Cause:**

- The sidebar used a single `collapse` state that was only set for patient paths
- Manager menu had a specific path instead of a generic one
- No click handler to toggle menu expansion

**Solution:**

- Changed from single `collapse` state to `expandedMenu` state that tracks which menu index is expanded
- Updated Manager menu path from `/dash/operator/manager/register` to `/dash/operator/manager`
- Added click handler to toggle menu expansion when clicking on parent menu items
- Updated arrow rotation to use `expandedMenu === index` instead of `collapse`

### 2. Edit Manager Page Showing Blank

**Problem:** Navigating to Edit Manager page showed blank screen

**Root Causes:**

- Component only rendered if `authData.type === "manager"` but had no loading state
- No error handling for non-manager users
- Missing auth loading check

**Solution:**

- Added `authLoading` check from Redux state
- Added proper loading spinner while auth data loads
- Added access denied message for non-manager users
- Added navigation redirect for non-managers with toast error
- Added default values for all form fields to prevent undefined errors
- Added proper conditional rendering

## Changes Made

### Frontend Changes

#### 1. Sidebar Component (`Frontend/src/components/elements/Sidebar.jsx`)

**State Changes:**

```javascript
// Before
const [collapse, setCollapse] = useState(false);

// After
const [expandedMenu, setExpandedMenu] = useState(null);
```

**Manager Menu Path:**

```javascript
// Before
path: "/dash/operator/manager/register";

// After
path: "/dash/operator/manager";
```

**Click Handler:**

```javascript
onClick={() => {
  if (x.name == "Logout") {
    dispatch(logOut());
  } else if (x.children && x.children.length > 0) {
    setExpandedMenu(expandedMenu === index ? null : index);
  }
}}
```

**Location Change Handler:**

```javascript
useEffect(() => {
  const handleLocationChange = () => {
    const currentPath = window.location.hash;

    // Check which menu should be expanded based on current path
    operatorNavigation.forEach((item, index) => {
      if (item.children && item.children.length > 0) {
        const isChildActive = item.children.some((child) =>
          currentPath.includes(child.link)
        );
        if (isChildActive) {
          setExpandedMenu(index);
          setActiveNav(index);
        }
      } else if (currentPath === item.path || currentPath.includes(item.path)) {
        setActiveNav(index);
      }
    });
  };

  // ... rest of the code
}, [operatorNavigation]);
```

#### 2. Edit Manager Component (`Frontend/src/pages/dash/operator/EditManager.jsx`)

**Auth Loading Check:**

```javascript
const { authData, isLoading: authLoading } = useSelector((state) => state.auth);
```

**Access Control:**

```javascript
useEffect(() => {
  if (authData) {
    if (authData.type !== "manager") {
      toast.error("Only managers can access this page");
      navigate("/dash/");
      return;
    }

    setFormData({
      name: authData.name || "",
      email: authData.email || "",
      // ... with default values
    });
  }
}, [authData, navigate]);
```

**Conditional Rendering:**

```javascript
if (authLoading || !formData) {
  return <LoadingSpinner />;
}

if (!authData || authData.type !== "manager") {
  return <AccessDeniedMessage />;
}

return <EditForm />;
```

## How It Works Now

### Manager Menu Expansion

1. User clicks on "Manager" in sidebar
2. Click handler checks if menu has children
3. Toggles `expandedMenu` state to current index or null
4. Menu expands/collapses with animation
5. Arrow rotates 90 degrees when expanded

### Edit Manager Page

1. User clicks "Edit My Profile" under Manager menu
2. Component loads and checks auth state
3. If loading, shows spinner
4. If not manager, shows error and redirects
5. If manager, loads form with current data
6. User can edit and save changes

### Auto-Expansion on Navigation

1. User navigates to a child route (e.g., /dash/operator/manager/edit)
2. `useEffect` detects path change
3. Finds parent menu that contains this child route
4. Sets `expandedMenu` to that menu's index
5. Menu automatically expands to show active child

## Testing Checklist

- [x] Click on "Manager" menu item - should expand/collapse
- [x] Click on "Register Manager" - should navigate to registration page
- [x] Click on "Edit My Profile" - should navigate to edit page
- [x] Edit Manager page loads with current manager data
- [x] Non-managers cannot access Edit Manager page
- [x] Form fields are pre-populated with current values
- [x] Saving updates works correctly
- [x] Menu auto-expands when on a child route
- [x] Arrow rotates when menu expands/collapses
- [x] Multiple menus can be expanded independently

## Benefits

1. **Better UX**: Clear visual feedback when clicking menu items
2. **Proper Access Control**: Non-managers can't access manager-only pages
3. **Loading States**: Users see spinner instead of blank page
4. **Error Handling**: Clear error messages for access issues
5. **Auto-Expansion**: Menu automatically expands to show current page
6. **Independent Menus**: Each menu with children can expand/collapse independently

## Notes

- The `expandedMenu` state tracks which menu index is currently expanded
- Only one menu can be expanded at a time (clicking another collapses the first)
- Menus without children navigate directly when clicked
- Menus with children toggle expansion when clicked
- Arrow icon rotates 90 degrees when menu is expanded
- Edit Manager page requires manager authentication
- Form data includes default values to prevent undefined errors
