# Daily Workout

A mobile-first home workout calendar. Open it for three exercises on training days or a simple rest message on Wednesdays and Sundays.

- Choose **Equipment** to enable or disable a pull-up bar, long resistance band or mini loop band. All three are enabled initially. Chair dips are optional and off by default. Tap **Try chair dips** on Monday of week B or Thursday of week C, or enable **Sturdy chair for dips** in Equipment.
- For dips, use one sturdy, non-rolling chair against a wall. Keep your feet flat, bend your knees and lower only a few inches. Skip dips if you have shoulder problems. Stop any painful movement.
- Each equipment exercise has a bodyweight alternative. Some swaps change the muscle focus. For example, shoulder taps train shoulders and core. For biceps work without a band, you can curl two filled water bottles.
- Select an exercise for instructions. Tap **No equipment** to swap one exercise for that date. Tap **Use band**, **Use mini loop** or **Use pull-up bar** to switch back. These swaps last until you reload or save new equipment preferences.
- Choose **Week A**, **Week B** or **Week C** to see the same weekday in the selected three-week cycle. Use arrows to move seven days at a time. **Today** returns to the current workout.
- The three-week plan repeats from Monday, 28 December 2026 (week A). Everyone on the same local calendar date gets the same exercise slots.
- The app checks for a date change at local midnight and when the page becomes active. Only equipment preferences are stored locally. There are no workout logs, accounts, trackers or external services.

## Daily mobility

Tap **Mobility** beside Equipment to open a five-minute routine. Tap any of the five exercises to expand its instructions. Close with the × button, Escape or a downward swipe from the heading on mobile.

Mobility follows the selected date in Workout and today’s local date in Challenge. The weekly schedule in `mobility.js` covers upper body on Monday and Thursday, lower body on Tuesday and Friday, and spine and posterior chain on Wednesday and Saturday. On Sunday the button opens a rest message.

## New Year’s Challenge

[Open today’s challenge](https://workout.coolship.dev/#challenge). The challenge is a separate workout. It follows the device’s local date even when the regular calendar is showing another day. Before 1 January 2027, it previews Day 1. The count resets each January and includes leap days.

- Each training date targets its day number in the year. One repetition, one second held or one easy step or tap counts as one. Alternate sides on one-sided moves and count each side once. All quantities are daily totals, so you can break them into smaller sets.
- January 1–20 are push-ups only, including Wednesdays and Sundays. Start with one push-up and add one each day through 20 push-ups on January 20.
- From January 21, the regular rotation follows the original calendar dates. Each of three strength exercises gets at most 20 counts. The rest goes to easy movement. For example, 1 March 2027 is Day 60 with 20 push-ups, 20 squats and 20 crunches.
- From January 21, Wednesday and Sunday replace reps with 6,000 steps including everyday walking. Resume at the next calendar day’s number without catching up on skipped reps.
- On Thursdays you can swap a dead hang for a floor hold. The high plank has an optional feet-supported planche lean for experienced participants. The challenge only uses the pull-up bar preference. It records no progress.
- These targets are rules for the game, not personalized training recommendations. Reduce volume or rest when needed. Stop for pain. Avoid adding the challenge on top of a demanding workout for the same muscles.

The daily targets and rest-day step goal are defined in `challenge.js`.

## Exercise references

- [Mayo Clinic on strength training and rest](https://www.mayoclinic.org/healthy-lifestyle/fitness/in-depth/weight-training/art-20045842)
- [Dead hang technique](https://www.healthline.com/health/fitness-exercise/dead-hang) and [GMB’s planche progressions](https://gmb.io/planche/)


- [Cleveland Clinic on calisthenics](https://health.clevelandclinic.org/calisthenics) and [pull-ups](https://health.clevelandclinic.org/pull-ups)
- [American Council on Exercise bodyweight library](https://www.acefitness.org/resources/everyone/exercise-library/equipment/no-equipment/)
- [Mayo Clinic core exercises](https://www.mayoclinic.org/healthy-lifestyle/fitness/in-depth/core-strength/art-20546851)
- [British Heart Foundation chair dip instructions](https://www.bhf.org.uk/informationsupport/heart-matters-magazine/activity/strength-exercises) and [research on shoulder extension in dips](https://www.mdpi.com/1660-4601/19/20/13211/)
- [NHS guidance on bicep curls with household items](https://www.nhs.uk/live-well/exercise/strength-exercises/)

## Run locally

Open `index.html` in a modern browser or serve this directory with `python3 -m http.server 8000` and visit [localhost](http://localhost:8000).

## GitHub Pages

In the repository's [Pages settings](https://github.com/DuarteG06/dailyWorkout/settings/pages), choose **Deploy from a branch**, select **main** and **/ (root)**, then save. The custom domain is [workout.coolship.dev](https://workout.coolship.dev/). Keep the CNAME file in place. The app uses relative paths and needs no build step.

The workout definitions live in `plan.js`. Calendar behavior and equipment settings are in `app.js`. The landscape artwork is drawn locally in `landscape.js`.
