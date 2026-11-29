# Interactive User Registration Form - Reflection

### 1. How did event.preventDefault() help in handling form submission?

Usually a form reloads the page when you submit it. `event.preventDefault()` stops the reload, so my JavaScript can check the fields first and show errors or a success message.

### 2. What is the difference between using HTML5 validation attributes and JavaScript-based validation? Why might you use both?

HTML attributes like `required` and `minlength` set the rules and the browser checks them on its own. JavaScript lets add my own error messages. Using both means HTML sets the rules and JS makes the experience friendly.

### 3. Explain how you used localStorage to persist and retrieve the username. What are the limitations of localStorage for storing sensitive data?

When the form is submitted successfully, I save the username with `localStorage.setItem()`. When the page loads, I get it back with `localStorage.getItem()` and fill in the field. `localStorage` isn't secure, because any script on the page can read it, so it should never hold passwords or private data.

### 4. Describe a challenge you faced in implementing the real-time validation and how you solved it.

If I changed the password after typing the confirmation the confirm field didn't update. I fixed it by checking the confirm field again every time the password changes.

### 5. How did you ensure that custom error messages were user-friendly and displayed at the appropriate times?

I wrote a separate message for each kind of problem, like "Username is required" or "Password must be at least 8 characters." Errors show up while the user types and disappear when the field is fixed. On submit, the cursor jumps to the first field with an error.

#### Questions?

[Dmitry Ulasau](https://github.com/dmitryulasau)
