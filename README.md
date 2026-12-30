# Daily Workout

A mobile-first home workout calendar. Open it for three exercises on training days or a simple rest message on Wednesdays and Sundays.

- Choose **Equipment** to enable or disable a pull-up bar, long resistance band or mini loop band. All three are enabled initially. Each equipment exercise has a bodyweight alternative.
- Select an exercise for instructions. Tap **No equipment** to swap one exercise for that date. Tap **Use band**, **Use mini loop** or **Use pull-up bar** to switch back. These swaps last until you reload or save new equipment preferences.
- Choose **Week A**, **Week B** or **Week C** to see the same weekday in the selected three-week cycle. Use arrows to move seven days at a time. **Today** returns to the current workout.
- The three-week plan repeats from Monday, 28 December 2026 (week A). Everyone on the same local calendar date gets the same exercise slots.
- The app checks for a date change at local midnight and when the page becomes active. Only equipment preferences are stored locally. There are no workout logs, accounts, trackers or external services.

## Run locally

Open `index.html` in a modern browser or serve this directory with `python3 -m http.server 8000` and visit [localhost](http://localhost:8000).

## GitHub Pages

In the repository's [Pages settings](https://github.com/DuarteG06/dailyWorkout/settings/pages), choose **Deploy from a branch**, select **main** and **/ (root)**, then save. The custom domain is [workout.coolship.dev](https://workout.coolship.dev/). Keep the CNAME file in place. The app uses relative paths and needs no build step.

The workout definitions live in `plan.js`. Calendar behavior and equipment settings are in `app.js`. The landscape artwork is drawn locally in `landscape.js`.
