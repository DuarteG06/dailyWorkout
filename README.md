# Daily Workout

A mobile-first home workout calendar. Open it for three exercises on training days or a preview of the next session on rest days.

- Choose **Equipment** to enable or disable a pull-up bar, long resistance band or mini loop band. All three are enabled initially. Each equipment exercise has a bodyweight alternative.
- Select an exercise for form cues, suggested repetitions or hold time, and the alternative when available.
- Use the week arrows or a day to preview another date. **Today** returns to the current workout.
- The two-week plan repeats from Monday, 28 December 2026 (week A). Wednesdays and Sundays are rest days. Everyone on the same local calendar date gets the same exercise slots.
- The app checks for a date change at local midnight and when the page becomes active. Only equipment preferences are stored locally. There are no workout logs, accounts, trackers or external services.

## Run locally

Open `index.html` in a modern browser or serve this directory with `python3 -m http.server 8000` and visit [localhost](http://localhost:8000).

## GitHub Pages

In the repository's [Pages settings](https://github.com/DuarteG06/dailyWorkout/settings/pages), choose **Deploy from a branch**, select **main** and **/ (root)**, then save. Once published, the site URL is [duarteg06.github.io/dailyWorkout/](https://duarteg06.github.io/dailyWorkout/). The app uses relative paths and needs no build step.

The workout definitions live in `plan.js`. Calendar behavior and equipment settings are in `app.js`. The landscape artwork is drawn locally in `landscape.js`.
