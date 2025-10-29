## LEAP Dev NextJS Take Home Test

This is a very basic Book Store with static data and simple CRUD support.

Push this up to a public Github repository please. We will assess both code and commits in order to discern how you approach problem-solving.

Please do not use AI in any way, shape, or form.

---

Please implement the following:

1. Use a component library to make the UI and UX more appealing and user friendly. DONE

    I used MUI since it is one of the component libraries out there that is well-maintained, has community support, has all sorts of integration with popular frontend frameworks and libraries. It also follows Material Design by Google, which is one of the well documented design system. MUI also boasts components that are easy to use and has allowed users to quickly implement and customize them. 

[Explain here why you chose the one you did]

2. Implement dark mode that includes a switcher to go back to light mode. DONE

    I used useColorScheme hook from MUI to manage the modes (light, dark). This avoids 'recreating the wheel'. This function can also be achieved by using useContext hook with 2 separate CSS Classes (light and dark) and store the context in cookie/localstorage so the mode persists even after page reload.

3. Deleting a book displays a JavaScript alert. Replace this with modern UX. DONE

    I reused the modal component but applied different functions on the buttons, as well as updated the contents based on the original alert implementation. This makes use of the 'Dialog' component from MUI.

4. Add a rating system that goes up to 5 stars. DONE

    Since the property 'rating' is already in the form, I made use of the 'Rating' component from MUI and then passed the necessary props into the component. I added a text input for rating value for the add/update form. 

5. There is a bug in the code. Find it and fix it. DONE

    The bug is in handleUpdateBook. The original code shows the returned array for the selectedBook is {...updatedBook, ...book} which means that we spread the values of updatedBook and then overlap it with the values of book. The 2 arrays should be switched like this: {...book, ...updatedBook} so the new values from the form will be in the new state.

[Explain here what the bug was and how you fixed it]

Good luck and have fun!
