<!--
title: Angular 22 Crash Course
date: 2026-12-15
venue: YouTube
tags: Angular, Signals, Signal Forms, YouTube
description: A 90-minute Angular 22 crash course for developers new to Angular: components, templates, signals, inputs and outputs, routing, httpResource and Signal Forms, with the teaching code typed by hand while building a Job Tracker app.
-->

> _"We're an Angular shop. You start on Monday."_

You know JavaScript. Maybe React, Java, or C#. Not Angular.

<!-- .element: class="fragment" -->

A lot of the Angular tutorials out there still teach the Angular of 2020.

<!-- .element: class="fragment" -->

**90 minutes. Angular 22. Every line that teaches something, typed by hand.**

<!-- .element: class="fragment" -->

Note:
*Budget for Part 0 (hook to Whoami): 3 minutes.*

Maybe a new team just sent you that. Or the interview take-home is in Angular.

You can already program. You just haven't touched Angular, and you don't have a week.

And a lot of what's out there still teaches NgModules and `*ngIf`. It runs, but it's not what `ng new` gives you today.

So we build one real app on Angular 22. The code that teaches something, I type by hand. Repeated markup, I paste, and I'll tell you when.

*Under 40 seconds. Keep the energy up, this is the hook.*

---

## What you'll have in 90 minutes

- A list of job applications as cards, with a filter, a search box, and a count per status
<!-- .element: class="fragment" -->

- A detail page per application, and an "Add application" page
<!-- .element: class="fragment" -->

- Data from a real local REST API: load, update, add
<!-- .element: class="fragment" -->

- A form with validation that saves to that API
<!-- .element: class="fragment" -->

<small>Job Tracker. Angular 22.3, Tailwind CSS, daisyUI, json-server.</small>

Note:
*Reset first: git restore db.json, and clear the job-tracker.filter key in localStorage (or use a fresh browser profile).*

*Flip to the finished app in the browser. Keep the window still, no fast scrolling.*

This is Job Tracker. If you're job hunting, it's actually useful.

Eight applications, and a count per status. I click Interview, two cards. I type Bluefern, one card.

I click the company, and I'm on its detail page. Back to the list, I change a status, and it saves to the API.

And the form. Save with nothing filled in, and it tells me what's missing. Fill it in, save, and it's in the list.

Components, signals, routing, an HTTP API, and forms. The day-one things at an Angular job.

*Flip back to the slides.*

---

# Angular 22 Crash Course

### Build a real app, signals first, in 90 minutes

<small>Muhammad Ahsan Ayaz · GDE in AI & Angular</small><br/>
<small>YouTube · codewithahsan</small>

Note:
I'm Ahsan, and this is the Angular 22 crash course.

Everything here is stable Angular 22.3. Nothing experimental, nothing in developer preview.

Chapters are in the description. If you're new to Angular, go in order.

*Under 20 seconds.*

---

## Who this is for

- You can already program, in JavaScript or another language
<!-- .element: class="fragment" -->

- You're new to Angular, or your Angular knowledge is a few versions old
<!-- .element: class="fragment" -->

- You need it soon: an interview, a work project, a legacy codebase
<!-- .element: class="fragment" -->

<small>You need: Node.js 22.22.3+, 24.15+, or 26+ · Git · a code editor · basic TypeScript</small>

<!-- .element: class="fragment" -->

<small>Fell behind? Parts 2 to 7 end on git tags: `git restore --source=part-3 -- src`</small>

<!-- .element: class="fragment" -->

Note:
This is for people who can already code. If you've written JavaScript, TypeScript, Java, or C#, you'll be fine.

Many of you will land in a codebase older than this video. So each Part ends with a slide showing the old way of writing the same thing, so you recognize it at work. We don't type any of it.

You need Node.js: 22.22.3 or later on the 22 line, 24.15 or later on 24, or 26 and up. Check with `node --version`. Plus Git and an editor, I'm using VS Code.

The repository is in the description. Clone it, switch to the `start` branch, and build along. Part 1 ends on the `start` branch itself, and Parts 2 to 7 each end on a git tag, `part-2` to `part-7`. Fall behind, and from the repository root, on your own branch, run `git restore --source=part-N -- src`. It replaces the `src` folder with the finished state of Part N and keeps you on your branch, with `snippets/` still there. Your own changes in `src` are overwritten, so commit first if you want to keep them. If you have an AI coding agent open in the repository, you can also just tell it "run step N".

---

## Whoami

<div style="display:flex;gap:2rem;align-items:center">
<div style="flex:2">

**Muhammad Ahsan Ayaz** - GDE in AI & Angular. I teach Angular on this channel.

</div>
<div style="flex:1;text-align:center;opacity:0.5">
<small>Still types <code>*ngIf</code> from muscle memory. Deletes it every time.</small>
</div>
</div>

Note:
Five seconds on me. I'm a Google Developer Expert in Angular and in AI, and I've been writing Angular since before it had signals, which is why I know exactly which old habits to unlearn.

Right. Let's set up.

---

# Part 1

## Setup

Note:
*Budget for Part 1: 8 minutes.*

Part one. We create a brand new Angular app with the CLI, so you see the questions it asks and the files it writes.

Then we switch to the starter branch for this course, which has the styling and a small API already set up, so we never type CSS on camera.

--

## One command

```bash
npx @angular/cli@22.3 new angular-22-in-90
```

| Prompt | Our answer |
|---|---|
| Which stylesheet system would you like to use? | Tailwind CSS |
| Do you want to enable Server-Side Rendering (SSR) and Static Site Generation (SSG/Prerendering)? | No |
| Which AI tools should Angular integrate with? | Claude Code |

<!-- .element: class="fragment" -->

<small>No prompt for routing or zoneless. Routing is on by default, and the app is zoneless.</small>

<!-- .element: class="fragment" -->

Note:
One command. `npx` runs the Angular CLI without installing it globally, and the `@22.3` means you get the same CLI version I use. The course repository pins the framework version exactly, so your app runs the same Angular as mine.

The name goes in as an argument, so the CLI skips asking for it. Then three questions.

Stylesheet: there's plain CSS, Sass, Less, and Tailwind CSS. We pick Tailwind.

Server-side rendering: no. It's a great feature, but it's not day-one material, and it adds a server to everything.

The last one asks which AI tools you use, and writes a best-practices file plus a config for the Angular MCP server, so an AI assistant writes current Angular instead of 2019 Angular.

And notice what it doesn't ask. Older CLIs asked whether you wanted routing. Now routing is just on. And there's no question about zone.js, because new apps don't use it. More on that in a minute.

*If the CLI asks about sharing usage data, that's a one-time question on a fresh machine. Answer either way.*

--

## What it writes

```text
CREATE angular-22-in-90/angular.json (1933 bytes)
CREATE angular-22-in-90/package.json (886 bytes)
CREATE angular-22-in-90/CLAUDE.md (2909 bytes)
CREATE angular-22-in-90/.mcp.json (121 bytes)
CREATE angular-22-in-90/src/main.ts (222 bytes)
CREATE angular-22-in-90/src/index.html (299 bytes)
CREATE angular-22-in-90/src/styles.css (104 bytes)
CREATE angular-22-in-90/src/app/app.ts (299 bytes)
CREATE angular-22-in-90/src/app/app.html (20144 bytes)
CREATE angular-22-in-90/src/app/app.config.ts (312 bytes)
CREATE angular-22-in-90/src/app/app.routes.ts (77 bytes)
```

<small>Trimmed. Notice the names: `app.ts`, not `app.component.ts`.</small>

Note:
Here's the part of the output that matters.

`angular.json` is the workspace config: how to build, serve, and test. You'll rarely edit it.

`CLAUDE.md` and `.mcp.json` come from that AI tools answer.

Then `src`. `index.html` is the one HTML page. `main.ts` starts the app. And inside `src/app`, the root component is three files: `app.ts`, `app.html`, `app.css`.

Look at the names. `app.ts`, not `app.component.ts`. The style guide dropped the `.component` suffix in Angular 20. If your tutorial or your team's codebase has `.component.ts` everywhere, that's the older convention, not a mistake. New code doesn't use it.

--

## How the app starts

```typescript
import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';

bootstrapApplication(App, appConfig)
  .catch((err) => console.error(err));
```

```typescript
import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  imports: [RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('angular-22-in-90');
}
```

<small>`main.ts` boots one component. That component is a class with a decorator. No NgModule anywhere.</small>

Note:
`main.ts` is five lines. Take the `App` component, take the config, start.

And `App` itself is a plain TypeScript class with a `@Component` decorator on top. The decorator tells Angular three things: which tag this component owns, that's `selector: 'app-root'`, where its template is, and what else it uses, in `imports`.

That `imports` array is how components work now. If a template uses another component, you import it right there. In older Angular, everything was registered in something called an NgModule. You won't write a single one in this video.

There's no `standalone: true` either. Standalone is the default, so the CLI doesn't write it.

--

## Zoneless, in one sentence

```typescript
import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes)
  ]
};
```

**Angular no longer watches everything you do. It updates the screen when you tell it something changed.**

<!-- .element: class="fragment" -->

<small>No `zone.js` in `package.json`. Components are OnPush by default. Part 3 shows how you tell it.</small>

<!-- .element: class="fragment" -->

Note:
This is `app.config.ts`, the app-wide setup. Error listeners, and the router with an empty list of routes. We fill those routes in Part 5.

Now, the one sentence on zoneless.

*Pause before the sentence.*

Angular no longer watches everything you do. It updates the screen when you tell it something changed.

For years, Angular shipped a library called zone.js that patched every click, every timer, every HTTP call in the browser, and after each one Angular re-checked your whole app. It worked, but it was magic, and it was slow on big pages.

New apps don't have zone.js at all. And every component is OnPush by default, which means Angular only re-checks a component when it has a reason to.

How do you give it a reason? That's Part 3, and it's the most important part of this video. Hold that thought.

--

## 🎬 Demo: from `ng new` to the starter branch

<small>Cut to terminal and editor. What viewers see:</small>

1. `ng new` in a scratch folder: the three prompts, the file list, `npm install`
<!-- .element: class="fragment" -->

2. The generated app running on `localhost:4200`
<!-- .element: class="fragment" -->

3. The course repository on the `start` branch: `npm install`, then `npm start`
<!-- .element: class="fragment" -->

4. A tour: `styles.css`, `db.json`, `job.ts`, `seed-jobs.ts`, the API on port 3000
<!-- .element: class="fragment" -->

Note:
*Reset first: git restore db.json, and clear the job-tracker.filter key in localStorage (or use a fresh browser profile).*

*Cut to the terminal. Check that the prompt and the window title show no personal data.*

1. *In a scratch folder, run `npx @angular/cli@22.3 new angular-22-in-90`.*
2. *Answer: Tailwind CSS, No, Claude Code. Let the install finish.*
3. *Run `cd angular-22-in-90`, then `npx ng serve`. Open `http://localhost:4200`, show the generated welcome page for two seconds. Stop the server with `Ctrl+C`.*

That's a fresh Angular app. It works, it's just empty.

Now, I don't want you to watch me type CSS for ten minutes. So the course repository has a `start` branch with the styling and a tiny API already set up. Same app, same Angular version, a few extras.

4. *Close the scratch folder. In the cloned course repository, run `git switch start`, then `npm install`, then `npm start`. Open `http://localhost:4200`: a small starter card on the dim theme.*

`npm start` runs two things at once. The Angular dev server on port 4200, and json-server on port 3000, which turns `db.json` into a REST API.

5. *Open `src/styles.css`.*

Tailwind, plus daisyUI with the dim theme. daisyUI gives us class names like `card`, `badge`, and `btn`, so the markup stays short.

6. *Open `db.json`. It is in the repository root, next to `package.json`, not in `src`. Scroll once, slowly.*

Eight job applications. Fictional companies. This is what the API serves.

7. *Open `http://localhost:3000/jobs` in the browser.*

There it is, as JSON. We'll talk to this in Part 6. Until then we use the same data from a TypeScript file.

8. *Open `src/app/job.ts`, then `src/app/seed-jobs.ts`.*

*Cut back to slides for the `job.ts` slide.*

--

## The data model, already on `start`

```typescript
export const API_URL = 'http://localhost:3000';
export const JOB_STATUSES = ['applied', 'interview', 'offer', 'rejected'] as const;
export type JobStatus = (typeof JOB_STATUSES)[number];
export type StatusFilter = JobStatus | 'all';
export interface Job {
  id: string;
  company: string;
  role: string;
  location: string;
  status: JobStatus;
  appliedOn: string; // ISO date, for example '2026-11-02'
  notes: string;
}
export type NewJob = Omit<Job, 'id'>;
```

<small>Plain TypeScript. `seed-jobs.ts` exports `SEED_JOBS: Job[]`, the same eight jobs as `db.json`.</small>

Note:
This is `job.ts`, and it's not Angular at all. It's plain TypeScript, which is a nice reminder that a lot of an Angular app is just TypeScript.

`JOB_STATUSES` is a list of four statuses, `as const`, and `JobStatus` is derived from it, so the type and the list can never drift apart.

`StatusFilter` is a status, or `all`. We use it for the filter buttons in Part 3.

A `Job` has an id, company, role, location, status, the date you applied, and notes. `NewJob` is a job without an id, because the API hands out the id. That's for the form in Part 7.

And `seed-jobs.ts` exports the same eight jobs as `db.json`, as a TypeScript array. That's our data until Part 6.

*Reminder for viewers: this state is the `start` branch. Tag `part-1` is the plain `ng new` app, before `job.ts` and `seed-jobs.ts`.*

That's setup done. Let's build a component.

---

# Part 2

## Components and templates

Note:
*Budget for Part 2: 14 minutes.*

Part two. Components and templates. This is where most of your Angular time goes.

We'll build a header, then a list of job cards from the seed data. On the way you'll see interpolation, property binding, event binding, `@if`, `@for`, and one pipe.

By the end of this Part, we have a list on screen. And a small problem, which Part 3 fixes.

--

## A component is a class with a template

```typescript
import { Component } from '@angular/core';

@Component({
  selector: 'app-header',
  template: `
    <header class="navbar bg-base-200 px-6 shadow">
      <h1 class="text-xl font-bold">Job Tracker</h1>
    </header>
  `,
})
export class Header {}
```

<small>`selector` is the tag you write. `template` is what renders. The class holds the data, and this one has none.</small>

Note:
Here's the smallest component you'll ever write. The header.

The `@Component` decorator takes a `selector`, that's the custom tag, `app-header`. And a `template`. This one is inline, in backticks, because it's three lines. For anything bigger, you put the template in its own HTML file with `templateUrl`. We'll do that next.

The class is empty, because the header has no data. That's fine. A component with no logic is still a component.

The file is `header.ts` and the class is `Header`. No `Component` suffix on the class, no `.component` in the file name.

--

## To use a component, import it

```typescript
import { Component } from '@angular/core';
import { Header } from './header/header';
import { JobList } from './pages/job-list/job-list';

@Component({
  imports: [Header, JobList],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {}
```

```html
<app-header />
<app-job-list />
```

<small>Import the class, add it to `imports`, write its tag. Forget the import and the build tells you.</small>

Note:
This is the root component after we've wired in our two components.

Two steps every time. Import the class at the top of the file, and add it to the `imports` array. Then you can use its tag in the template.

The template is `app.html`, and it's two lines now. Self-closing tags, like in JSX.

If you use a tag and forget the import, the Angular compiler stops the build and tells you which element it doesn't know. It doesn't silently render nothing. That's one of the nice things about Angular: a lot of mistakes are compile errors.

--

## Data lives on the class

```typescript
import { DatePipe } from '@angular/common';
import { Component } from '@angular/core';
import { Job, JobStatus } from '../../job';
import { SEED_JOBS } from '../../seed-jobs';

@Component({
  selector: 'app-job-list',
  imports: [DatePipe],
  templateUrl: './job-list.html',
})
export class JobList {
  jobs: Job[] = SEED_JOBS;

  protected readonly statusClass: Record<JobStatus, string> = {
    applied: 'badge-info',
    interview: 'badge-warning',
    offer: 'badge-success',
    rejected: 'badge-error',
  };

  logJob(job: Job) {
    console.log(job);
  }
}
```

<small>Whatever is on the class, the template can read. `protected` means "for my template only".</small>

Note:
The job list. This one has a separate template file, `job-list.html`.

Three things on the class. `jobs`, the eight seed jobs. `statusClass`, a map from status to a daisyUI badge color. And `logJob`, a method the template calls on a click.

Everything on the class is available in the template. That's the whole contract between the two files.

`statusClass` is `protected`. That means "my template can use this, but other code shouldn't". It's a small habit, and you'll see it in the Angular style guide.

And `DatePipe` is in `imports`. Pipes are imported exactly like components.

--

## `@for`, `track`, `@empty`

```html
<div class="grid gap-4">
  @for (job of jobs; track job.id) {
    <article data-testid="job-card" class="card bg-base-200 shadow">
      <!-- ... -->
    </article>
  } @empty {
    <p class="text-center opacity-70">No applications yet</p>
  }
</div>
```

- `track job.id` tells Angular which card is which, so it moves DOM instead of rebuilding it
<!-- .element: class="fragment" -->

- `track` is required. Leave it out and the build fails
<!-- .element: class="fragment" -->

- `@empty` renders when the list has nothing in it
<!-- .element: class="fragment" -->

Note:
This is the loop. `@for`, the item name, `of`, the list.

Then `track job.id`. This tells Angular how to recognize each item. When the list changes, Angular compares ids and moves or reuses the existing DOM instead of tearing it all down. It's required, and that's a good thing, because forgetting it was a classic performance bug in older Angular apps.

If your items have no id, `track $index` works, but use a real id when you have one.

And `@empty` is the else branch for a loop. No items, show this. No extra `if` needed.

--

## Four bindings you'll use every day

```html
<h2 class="card-title">{{ job.company }}</h2>
<p>{{ job.role }}</p>
<p class="text-sm opacity-70">
  {{ job.location }}, applied {{ job.appliedOn | date: 'mediumDate' }}
</p>
<!-- ... -->
<span class="badge" [class]="statusClass[job.status]">{{ job.status }}</span>
<!-- ... -->
@if (job.notes) {
  <p class="text-sm italic">{{ job.notes }}</p>
}
<!-- ... -->
<button type="button" class="btn btn-sm btn-ghost" (click)="logJob(job)">Log</button>
```

| Syntax | Name | Direction |
|---|---|---|
| `{{ value }}` | Interpolation | class to text |
| `[class]="..."` | Property binding | class to element |
| `(click)="..."` | Event binding | element to class |
| `\| date` | Pipe | formats a value in the template |

<!-- .element: class="fragment" -->

Note:
Every card uses four kinds of binding, and between them they cover most templates you'll ever write.

Double curly braces is interpolation. Put an expression in, get text out. Company, role, location.

Square brackets is property binding. `[class]` sets the element's class from an expression, here the badge color from our map. The static `class="badge"` and the bound one combine, so you get `badge badge-info`.

Round brackets is event binding. `(click)` calls `logJob` with the job. The trick to remember which is which: square brackets push data into the element, round brackets catch events coming out.

The pipe, `| date: 'mediumDate'`, turns `'2026-11-02'` into Nov 2, 2026. Angular has a handful of built-in pipes. `date` is the one you'll reach for most.

And `@if` is exactly what it looks like. Only show the notes paragraph when there are notes.

--

## 🎬 Demo: header and job list

<small>Cut to editor. What viewers see:</small>

1. `header.ts` typed from scratch, `App` imports it, the header appears
<!-- .element: class="fragment" -->

2. `job-list.ts`: the seed jobs, the badge map, `logJob`
<!-- .element: class="fragment" -->

3. `job-list.html`: the pasted card shell, then the bindings typed inside it
<!-- .element: class="fragment" -->

4. Eight cards render. Click Log, the job shows in the console
<!-- .element: class="fragment" -->

Note:
*Cut to the editor on the `start` branch. `npm start` is running. Browser on `localhost:4200` on the right.*

1. *Create `src/app/header/header.ts`. Type the whole file from the slide: the `Component` import, `@Component({`, `selector: 'app-header',`, `template:` with the backticks, `<header class="navbar bg-base-200 px-6 shadow">`, `<h1 class="text-xl font-bold">Job Tracker</h1>`, `</header>`, then `})` and `export class Header {}`.*

That's a component. Now we put it on the page.

2. *Open `src/app/app.ts`. Delete the `signal` and `RouterOutlet` imports and the `title` line. Type `import { Header } from './header/header';`, set `imports: [Header],` and leave `export class App {}`.*
3. *Open `src/app/app.html`. Select all and delete the starter markup, including `<router-outlet />` at the bottom. Type `<app-header />`.*

There's our header. Next, the list.

4. *Create `src/app/pages/job-list/job-list.ts`. Type the whole file from the slide: the `DatePipe`, `Component`, `Job, JobStatus` and `SEED_JOBS` imports, `@Component({` with `selector: 'app-job-list',`, `imports: [DatePipe],`, `templateUrl: './job-list.html',`, `})`, then the class with `jobs: Job[] = SEED_JOBS;`, the `statusClass` map, and `logJob(job: Job) { console.log(job); }`.*

`jobs` is just a property holding an array. Remember that, it matters at the end of this Part.

5. *Create `src/app/pages/job-list/job-list.html`. Paste the card shell from the Part 2 snippet in `snippets/`: the `<main>`, the grid `<div>`, the `card-body`, flex and plain `<div>` wrappers, the `card-actions` `<div>`, and their closing tags. Do not save `job-list.html` until step 11: format on save would collapse the empty wrappers into one line.*

That's styling only, so I pasted it. The parts that teach something, I type.

6. *Right below the grid `<div>`, above `card-body`: `@for (job of jobs; track job.id) {`, then `<article data-testid="job-card" class="card bg-base-200 shadow">`. Right below the closing `</div>` of `card-body`: `</article>`, then `}`.*

The `data-testid` is there for the tests in the repository. You can ignore it.

7. *Inside the plain `<div>`: `<h2 class="card-title">{{ job.company }}</h2>`, `<p>{{ job.role }}</p>`, and a `<p class="text-sm opacity-70">` with `{{ job.location }}, applied {{ job.appliedOn | date: 'mediumDate' }}` inside it.*
8. *After that `<div>`, still inside the flex `<div>`: `<span class="badge" [class]="statusClass[job.status]">{{ job.status }}</span>`.*
9. *After the flex `<div>`: `@if (job.notes) {`, `<p class="text-sm italic">{{ job.notes }}</p>`, `}`.*
10. *Inside `card-actions`: `<button type="button" class="btn btn-sm btn-ghost" (click)="logJob(job)">Log</button>`.*
11. *Change the `}` below `</article>` to `} @empty {`, then `<p class="text-center opacity-70">No applications yet</p>` and `}`. Now save.*
12. *Open `app.ts` again. Type `import { JobList } from './pages/job-list/job-list';` and change the array to `imports: [Header, JobList],`. In `app.html`, add `<app-job-list />` below the header.*

Eight cards. Company, role, a formatted date, and a colored badge per status.

13. *Open DevTools, Console tab. Click Log on the first card.*

And there's the job object in the console. Event binding works.

*Close DevTools. This state is `part-2`.*

--

## A cliffhanger

`jobs` is a plain property.

<!-- .element: class="fragment" -->

Change it after the first render, and **the screen doesn't move**.

<!-- .element: class="fragment" -->

<small>No zone.js watching, OnPush by default. Angular has no idea you changed anything.</small>

<!-- .element: class="fragment" -->

Note:
Now, here's the thing I want you to notice before we move on.

`jobs` is a plain property. Angular rendered it once, and it looks great.

But if some code changes `jobs` later, say it filters the list, or replaces it with data from a server, the screen does not update. The cards just sit there.

Remember the zoneless slide from Part 1? There's no zone.js watching your code anymore, and components are OnPush by default. A plain property is just a variable. Angular has no idea you changed it.

*Flip to the browser. In the DevTools console, run `ng.getComponent(document.querySelector('app-job-list')).jobs = []`. No element selection needed.*

I just set `jobs` to an empty array. Eight cards, still on screen.

*Click Log on any card.*

And now they're gone. The click happened inside the component's template, so Angular had a reason to look again. Until then, it had none.

That's not a bug, that's the design. Angular updates when it's told something changed, and a plain property can't tell it anything.

*Reload the page to get the cards back.*

So how do you tell Angular that something changed, without waiting for a click? That's exactly what signals are for, and it's Part 3.

--

## ⚠️ You will see this in old code

<div style="display:flex;flex-direction:column;gap:0.4rem;text-align:left">
<div style="border-left:4px solid #EA4335;padding-left:1rem">

**Old**

```html
<article *ngFor="let job of jobs; trackBy: trackById">
  <h2>{{ job.company }}</h2>
  <p *ngIf="job.notes">{{ job.notes }}</p>
</article>
<p *ngIf="jobs.length === 0">No applications yet</p>
```

`user.component.ts` · `class UserComponent`

</div>
<div style="border-left:4px solid #34A853;padding-left:1rem">

**Now**

```html
@for (job of jobs; track job.id) {
  <article data-testid="job-card" class="card bg-base-200 shadow">
    <!-- ... -->
    @if (job.notes) {
      <p class="text-sm italic">{{ job.notes }}</p>
    }
  </article>
} @empty {
  <p class="text-center opacity-70">No applications yet</p>
}
```

`user.ts` · `class User`

</div>
</div>

Note:
On top, the same list in a lot of existing apps: `*ngFor` and `*ngIf`, which need `CommonModule` or their own imports. Deprecated, not removed, so you'll see them for years.

Below, what we typed, built into the template.

And `user.component.ts` with `class UserComponent` is the old file naming. Today it's `user.ts`, `class User`.

*20 seconds. Don't type any of this.*

---

# Part 3

## Signals

Note:
*Budget for Part 3: 14 minutes.*

Part three. Signals. If you take one Part of this video seriously, take this one.

We'll start with why they exist, before any code. Then we use them to build a status filter, a count per status, a filter that survives a page reload, and a highlighted card.

--

## Why signals?

> Angular updates the screen when a **signal** that the template reads changes.

- A plain property is just a variable. Nobody is told when it changes
<!-- .element: class="fragment" -->

- A signal is a value that keeps a list of who read it
<!-- .element: class="fragment" -->

- Set it, and Angular updates the components that read it. The rest of the app is left alone
<!-- .element: class="fragment" -->

Note:
Remember the cliffhanger? We changed `jobs`, and the screen didn't move.

Here's why, and here's the fix, in one sentence.

*Pause before the sentence.*

Angular updates the screen when a signal that the template reads changes.

A plain property is just a variable. You can change it all day, nobody gets told.

A signal is a value in a small box. When a component's template reads it, the signal remembers: this component depends on me. When you set a new value, Angular refreshes the components that read it. Not the whole app.

To be precise, the unit is the component's template, not the single binding. Angular re-checks that whole template, and skips every component that didn't read the signal.

That's the deal Angular makes with you now. You keep your state in signals, and Angular never has to guess what changed.

*[CONFIRM]* If you watched the 2024 version of this course, I told you to use signals and never really said why. This is the why.

*The animation is on the next slide. Keep this slide around 60 seconds.*

--

## The signal graph

<video src="assets/images/angular-22-crash-course/signal-graph.mp4" poster="assets/images/angular-22-crash-course/signal-graph-poster.png" data-autoplay loop muted playsinline style="height: 520px; border-radius: 14px;"></video>

Note:
Here's the job list as a graph. Two signals on the left: `filter` and `jobs`. Two computeds in the middle: `filtered` reads both, `counts` reads only `jobs`.

Now I set `filter` to `'interview'`. The pulse goes to `filtered`, to the linked signal, to the effect that saves to localStorage, and to the `JobList` template. The list drops to two cards.

`counts` doesn't re-run, because it never read `filter`.

Change a signal. Angular updates the components that read it.

--

## `signal()`: state you set

```typescript
readonly jobs = signal<Job[]>(SEED_JOBS);
readonly filter = signal<StatusFilter>(savedFilter());
```

```html
@for (job of filtered(); track job.id) {
  <!-- ... -->
} @empty {
  @if (jobs().length === 0) {
    <p class="text-center opacity-70">No applications yet</p>
  } @else {
    <p class="text-center opacity-70">No applications match this filter</p>
  }
}
```

| You want to | You write |
|---|---|
| Read | `filter()` |
| Replace | `filter.set('interview')` |
| Change from the old value | `jobs.update((jobs) => ...)` |

<!-- .element: class="fragment" -->

Note:
`signal()` takes a starting value and gives you a writable signal.

`jobs` starts as the seed jobs, `filter` starts as whatever filter you had last time. We'll write `savedFilter` in a minute.

To read a signal, you call it like a function. `jobs()`, with parentheses. That call is the read that Angular tracks. In the template too: `jobs().length`.

To write, `set` with a new value, or `update` with a function that gets the old value and returns the new one. We use `update` in Part 4.

The number one mistake on day one: forgetting the parentheses. Sometimes the compiler saves you. Loop over `jobs` without calling it, and the build fails. But `jobs.length` instead of `jobs().length` compiles fine, because a signal is a function, and every function in JavaScript has a `length`. It's just always zero. So when something on screen looks stuck, check your parentheses first.

--

## `computed()`: state you derive

```typescript
readonly filtered = computed(() => {
  const filter = this.filter();
  return filter === 'all' ? this.jobs() : this.jobs().filter((job) => job.status === filter);
});

readonly counts = computed(() => {
  const counts: Record<JobStatus, number> = { applied: 0, interview: 0, offer: 0, rejected: 0 };
  for (const job of this.jobs()) {
    counts[job.status]++;
  }
  return counts;
});
```

<small>Read-only. Recomputes only when a signal it read changes, and only when someone asks for the value.</small>

Note:
Most of your state isn't really state. It's derived from other state. The filtered list is derived from the jobs and the filter. The counts are derived from the jobs.

For that, you use `computed`. You give it a function, it reads some signals, it returns a value.

Angular tracks what it read. `filtered` reads `filter` and `jobs`. So when the filter changes, `filtered` recomputes. `counts` only reads `jobs`, so clicking a filter button does not recount anything.

And it's lazy and cached. If nothing it depends on changed, reading it again just returns the stored value.

You can't set a computed. That's the point. You never have to keep two pieces of state in sync by hand, because one is a formula over the other.

--

## `effect()`: when something should happen

```typescript
const FILTER_KEY = 'job-tracker.filter';
const FILTERS: StatusFilter[] = ['all', ...JOB_STATUSES];

function savedFilter(): StatusFilter {
  const saved = localStorage.getItem(FILTER_KEY);
  return FILTERS.find((filter) => filter === saved) ?? 'all';
}
// ...
  private readonly saveFilter = effect(() => localStorage.setItem(FILTER_KEY, this.filter()));
```

<small>An effect runs once, then again every time a signal it read changes. Use it to talk to the outside world, not to set other signals.</small>

Note:
Sometimes you don't want a value, you want something to happen. Like saving the filter to `localStorage` whenever it changes.

That's `effect`. It runs once, records what it read, here `this.filter()`, and runs again when that changes. It's a private class field, because effects must be created inside a component or service.

On start, `savedFilter()` reads the value back, and only accepts a known filter. Never trust `localStorage`.

Rule of thumb: effects talk to the outside world. If you're setting a signal inside one, you wanted a `computed`.

--

## `linkedSignal()`: derived, but you can still set it

```typescript
readonly highlightedId = linkedSignal<StatusFilter, string | null>({
  source: this.filter,
  computation: () => null,
});
```

```html
<article
  data-testid="job-card"
  class="card cursor-pointer bg-base-200 shadow ring-primary"
  [class.ring-2]="job.id === highlightedId()"
  (click)="highlightedId.set(job.id)"
>
```

<small>Click a card to highlight it. Change the filter, and the highlight resets to `null` by itself.</small>

Note:
One more, and it's a short one.

When you click a card, we highlight it. That's state the user sets, so it's a signal. But when the filter changes, the highlighted card might not even be on screen anymore. So it should reset.

A plain signal can't reset itself. A computed can't be set. `linkedSignal` is both: a writable signal that resets when its source changes.

`source` is the filter. `computation` says what the value becomes when the source changes: `null`, nothing highlighted. In between, `highlightedId.set(job.id)` works like on any signal.

The two type arguments are on purpose. Without them, TypeScript sees `() => null` and decides the type is only ever `null`, and then `set` with an id won't compile. So we spell it out: the source is a `StatusFilter`, the value is a `string` or `null`.

`[class.ring-2]` is a class binding for one class. It adds `ring-2` when the expression is true.

--

## The template reads the signals

```html
<div class="mb-4 flex flex-wrap gap-2">
  @for (value of filters; track value) {
    <button
      type="button"
      class="btn btn-sm capitalize"
      [class.btn-primary]="filter() === value"
      [attr.data-testid]="'filter-' + value"
      (click)="filter.set(value)"
    >
      {{ value }}
    </button>
  }
</div>
```

<small>Reading `filter()` here is what connects this button to the signal. Clicking calls `set`.</small>

Note:
And here's where it all meets. The filter buttons.

One button per value in `filters`: all, applied, interview, offer, rejected. The Tailwind `capitalize` class makes them look like All, Applied, and so on.

`[class.btn-primary]` reads `filter()`. That read is the subscription. So when the filter changes, Angular re-checks this component's template, and leaves components that never read the filter alone.

`(click)` calls `filter.set(value)`. That's it. No manual refresh, no change detector, no subscription to clean up.

`[attr.data-testid]` binds an attribute rather than a property. Again, just for the tests.

--

## 🎬 Demo: filter, stats, saved filter, highlight

<small>Cut to editor. What viewers see:</small>

1. `jobs` becomes a signal, the template calls `jobs()`
<!-- .element: class="fragment" -->

2. Filter buttons and `filtered`: click Interview, two cards
<!-- .element: class="fragment" -->

3. The stats row from `counts`: 3, 2, 1, 2
<!-- .element: class="fragment" -->

4. Reload the page: the filter is still Interview
<!-- .element: class="fragment" -->

5. Click a card to highlight it, change the filter, the highlight is gone
<!-- .element: class="fragment" -->

Note:
*Cut to the editor, `src/app/pages/job-list/job-list.ts`. Browser on the right.*

First, `jobs` becomes a signal.

1. *Change the core import to `import { Component, computed, effect, linkedSignal, signal } from '@angular/core';`.*
2. *Change the job import to `import { JOB_STATUSES, Job, JobStatus, StatusFilter } from '../../job';`.*
3. *Replace `jobs: Job[] = SEED_JOBS;` with `readonly jobs = signal<Job[]>(SEED_JOBS);`.*

And look, the build breaks. The template still loops over `jobs` without calling it, and the compiler won't let you loop over a signal. That's the missing-parentheses mistake, caught for us. The loop is going to read `filtered()` anyway, so let's write the filter first.

4. *Above `@Component`, type `const FILTER_KEY = 'job-tracker.filter';` and `const FILTERS: StatusFilter[] = ['all', ...JOB_STATUSES];`.*
5. *Type the `savedFilter()` function: `function savedFilter(): StatusFilter {`, `const saved = localStorage.getItem(FILTER_KEY);`, `return FILTERS.find((filter) => filter === saved) ?? 'all';`, `}`.*
6. *In the class, below `jobs`: `readonly filter = signal<StatusFilter>(savedFilter());`.*
7. *Then `filtered`: `readonly filtered = computed(() => {`, `const filter = this.filter();`, `return filter === 'all' ? this.jobs() : this.jobs().filter((job) => job.status === filter);`, `});`.*
8. *Directly above `statusClass`, type `protected readonly filters = FILTERS;`.*
9. *In `job-list.html`, paste the stats and filter wrappers from the Part 3 snippet in `snippets/`: `<div class="stats mb-4 w-full bg-base-200 shadow">`, `<div class="stat">`, `<div class="mb-4 flex flex-wrap gap-2">` and their closing tags, between `<main>` and the grid `<div>`, then one empty line above the grid. Do not save with formatting until step 14: format on save would collapse the empty `stat` wrapper.*
10. *Inside the filter wrapper, type the 11 button lines from the slide: `@for (value of filters; track value) {`, `<button`, `type="button"`, `class="btn btn-sm capitalize"`, `[class.btn-primary]="filter() === value"`, `[attr.data-testid]="'filter-' + value"`, `(click)="filter.set(value)"`, `>`, `{{ value }}`, `</button>`, `}`.*
11. *Change the loop to `@for (job of filtered(); track job.id) {`. Save with File: Save without Formatting (`Ctrl+K S`), because the `stat` wrapper is still empty.*

*Click Interview in the browser.*

Two cards. Click Offer, one. Click All, eight. And I didn't write a single line that says "update the screen".

Next, the counts.

12. *In `job-list.ts`, below `filtered`, type the seven `counts` lines from the slide.*
13. *Below `filters`, type `protected readonly statuses = JOB_STATUSES;`.*
14. *In the stats wrapper in `job-list.html`, right above the pasted `<div class="stat">`, type `@for (status of statuses; track status) {`. Inside it: `<div class="stat-title capitalize">{{ status }}</div>` and `<div class="stat-value" [attr.data-testid]="'count-' + status">{{ counts()[status] }}</div>`. Right below its `</div>`: `}`. Now save normally.*

Applied 3, interview 2, offer 1, rejected 2. And clicking a filter doesn't touch these, because `counts` never read the filter.

Now, the effect.

15. *In `job-list.ts`, below `counts`, type `private readonly saveFilter = effect(() => localStorage.setItem(FILTER_KEY, this.filter()));`.*

*Click Interview, then reload the page.*

Still on Interview. That's the effect writing to `localStorage`, and `savedFilter()` reading it back on start.

Last one, the highlight.

16. *Below `counts`, above the effect, type the four `highlightedId` lines: `readonly highlightedId = linkedSignal<StatusFilter, string | null>({`, `source: this.filter,`, `computation: () => null,`, `});`.*
17. *In `job-list.html`, replace the single-line `<article ...>` with the six lines from the slide: `<article`, `data-testid="job-card"`, `class="card cursor-pointer bg-base-200 shadow ring-primary"`, `[class.ring-2]="job.id === highlightedId()"`, `(click)="highlightedId.set(job.id)"`, `>`.*
18. *Replace the `@empty` body with: `@if (jobs().length === 0) {`, `<p class="text-center opacity-70">No applications yet</p>`, `} @else {`, `<p class="text-center opacity-70">No applications match this filter</p>`, `}`. Save.*

*Click All, click a card to highlight it, then click Applied.*

Highlight's gone. The filter changed, so `highlightedId` reset to `null` on its own.

One small thing you might notice: clicking the Log button inside a card also highlights that card. The click bubbles up to the article. It's harmless, and the Log button is gone in the next Part anyway.

*This state is `part-3`.*

--

## ⚠️ You will see this in old code

<div style="display:flex;flex-direction:column;gap:0.4rem;text-align:left">
<div style="border-left:4px solid #EA4335;padding-left:1rem">

**Old**

```typescript
// zone.js re-checked everything after every event
filter: StatusFilter = 'all';

// or a BehaviorSubject, piped and subscribed
filter$ = new BehaviorSubject<StatusFilter>('all');
filtered$ = combineLatest([this.jobs$, this.filter$]).pipe(
  map(([jobs, filter]) =>
    filter === 'all' ? jobs : jobs.filter((job) => job.status === filter),
  ),
);
```

```html
<article *ngFor="let job of filtered$ | async">
```

</div>
<div style="border-left:4px solid #34A853;padding-left:1rem">

**Now**

```typescript
readonly filter = signal<StatusFilter>(savedFilter());

readonly filtered = computed(() => {
  const filter = this.filter();
  return filter === 'all' ? this.jobs() : this.jobs().filter((job) => job.status === filter);
});
```

```html
@for (job of filtered(); track job.id) {
```

</div>
</div>

Note:
Older apps keep state in plain fields, which update because zone.js re-checks everything after every event. Or in RxJS: a `BehaviorSubject`, `combineLatest`, and the `async` pipe.

Both work. Below, the same filter with signals. RxJS is still great for streams of events. For state, use signals.

*20 seconds.*

---

# Part 4

## Component communication

Note:
*Budget for Part 4: 10 minutes.*

Part four. Our list template is getting long, so we split it into components that talk to each other.

Data goes down with an input. Events come up with an output. And two-way binding uses a model.

--

## Let the CLI write the boilerplate

```bash
npx ng generate component job-card --style=none --skip-tests
npx ng generate component search-box --inline-template --style=none --skip-tests
npx ng generate component stats-bar --inline-template --style=none --skip-tests
```

```typescript
import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-job-card',
  templateUrl: './job-card.html',
})
export class JobCard {}
```

<small>`--style=none`: no CSS file, Tailwind covers it. `--skip-tests`: the specs are on `main` and come with the restore command.</small>

Note:
From here on, the CLI creates our components. `npx ng generate component` and a name.

`--style=none` skips the CSS file, Tailwind covers it. `--skip-tests` skips the spec: the specs are on `main`, and they come with the restore command. `--inline-template` keeps the template in the TypeScript file.

And look at the output: no `standalone`, no `changeDetection`. Exactly what we've been writing by hand.

--

## `input()` down, `output()` up

```typescript
import { DatePipe } from '@angular/common';
import { Component, input, output } from '@angular/core';
import { JOB_STATUSES, Job, JobStatus } from '../job';

@Component({
  imports: [DatePipe],
  selector: 'app-job-card',
  templateUrl: './job-card.html',
})
export class JobCard {
  readonly job = input.required<Job>();
  readonly highlighted = input(false);
  readonly statusChange = output<JobStatus>();
  readonly picked = output<void>();

  protected readonly statuses = JOB_STATUSES;
  // ...
}
```

<small>Inputs are signals: read them with `job()`. Outputs have one method: `emit()`.</small>

Note:
Here's the card's public API, four lines.

`input.required<Job>()`: the parent must pass a job, or the build fails. `input(false)`: optional, with a default.

Inputs are read-only signals, so in the template it's `job().company`, with parentheses.

`output<JobStatus>()` is an event that carries a status. `output<void>()` just says "I was picked".

The card owns nothing. It shows a job and reports what the user did.

--

## Both sides of the wire

```html
<select
  #select
  data-testid="status-select"
  class="select select-sm w-auto"
  (change)="statusChange.emit(statuses[select.selectedIndex])"
>
  @for (status of statuses; track status) {
    <option [value]="status" [selected]="status === job().status">{{ status }}</option>
  }
</select>
```

```html
<app-job-card
  [job]="job"
  [highlighted]="job.id === highlightedId()"
  (statusChange)="updateStatus(job.id, $event)"
  (picked)="highlightedId.set(job.id)"
/>
```

<small>Child template on top, parent template below. `$event` is whatever the child emitted.</small>

Note:
On top, inside the card: a status dropdown.

`#select` is a template reference variable, the DOM element by name. On change, I emit `statuses[select.selectedIndex]`. Why not `select.value`? It's typed as a plain `string`, and the output wants a `JobStatus`. The index gives me a real one, no cast.

Below, the parent. Square brackets for inputs, round brackets for outputs, like any HTML element. `$event` is what the child emitted.

--

## The parent owns the data

```typescript
readonly query = signal('');

readonly filtered = computed(() => {
  const filter = this.filter();
  const query = this.query().trim().toLowerCase();
  return this.jobs().filter(
    (job) =>
      (filter === 'all' || job.status === filter) &&
      (job.company.toLowerCase().includes(query) || job.role.toLowerCase().includes(query)),
  );
});
// ...
updateStatus(id: string, status: JobStatus): void {
  this.jobs.update((jobs) => jobs.map((job) => (job.id === id ? { ...job, status } : job)));
}
```

<small>`update` gets the old array and returns a new one. New array, new job object: the signal knows it changed.</small>

Note:
In the list, `updateStatus` calls `update` on `jobs`: old array in, new array out, with a copy of the changed job.

Don't mutate the job in place. If the signal gets the same array back, it assumes nothing changed.

And `filtered` now reads a `query` signal too. That's for the search box.

--

## `model()`: two-way binding

```typescript
import { Component, model } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-search-box',
  template: `
    <input
      #search
      type="search"
      class="input mb-4 w-full"
      data-testid="search-input"
      placeholder="Search company or role"
      [value]="query()"
      (input)="query.set(search.value)"
    />
  `,
})
export class SearchBox {
  readonly query = model('');
}
```

```html
<app-search-box [(query)]="query" />
```

<small>`[( )]` is "banana in a box": an input and an output in one. `query.set()` in the child writes to the parent's signal.</small>

Note:
A search box should be able to change the parent's value directly. That's `model()`: an input you can also write to.

In the child, `[value]` shows the query, and every keystroke calls `query.set`.

In the parent, `[(query)]="query"`, brackets and parentheses together. The child sets it, `filtered` recomputes, the list updates. No forms module needed.

--

## 🎬 Demo: card, search box, stats bar

<small>Cut to terminal, then editor. What viewers see:</small>

1. Three `npx ng generate component` commands
<!-- .element: class="fragment" -->

2. The card markup moves into `JobCard`: `job` becomes `job()`, a status dropdown replaces Log
<!-- .element: class="fragment" -->

3. Change a status: the badge and the count update
<!-- .element: class="fragment" -->

4. `SearchBox` with `model()`: type "blue", one card
<!-- .element: class="fragment" -->

5. `StatsBar` pasted, same input pattern
<!-- .element: class="fragment" -->

Note:
*Cut to the terminal, in the project root.*

1. *Run `npx ng generate component job-card --style=none --skip-tests`.*
2. *Run `npx ng generate component search-box --inline-template --style=none --skip-tests`.*
3. *Run `npx ng generate component stats-bar --inline-template --style=none --skip-tests`.*

*Switch to the editor. Open `src/app/job-card/job-card.ts`.*

The card first.

4. *Add `input, output` to the generated import: `import { Component, input, output } from '@angular/core';`. Type `import { JOB_STATUSES, Job, JobStatus } from '../job';`.*
5. *Cut the `DatePipe` import and the `statusClass` map out of `job-list.ts` and paste them into `job-card.ts`: the import as the first line, the map between the braces of `export class JobCard {}`. Change `imports: []` to `imports: [DatePipe],`.*

The build is red now, and it stays red until step 12, while the card is half moved. That's expected, so keep going.

6. *In the class, type `readonly job = input.required<Job>();`, `readonly highlighted = input(false);`, `readonly statusChange = output<JobStatus>();`, `readonly picked = output<void>();`, and `protected readonly statuses = JOB_STATUSES;` above the pasted `statusClass`.*

Now the markup.

7. *In `job-list.html`, cut the whole lines of the `<article>` block, from the `<article` line to the `</article>` line. In `job-card.html`, select the `<p>job-card works!</p>` line and paste over it. Save `job-card.html`, so the pasted lines move to the left edge.*
8. *Change the highlight line to `[class.ring-2]="highlighted()"` and the click to `(click)="picked.emit()"`.*
9. *Change `job.` to `job().` on the six data lines: company, role, location and date, the badge, the `@if (job().notes)`, and the notes paragraph.*
10. *Replace the Log button with the ten `<select>` lines from the slide: `<select`, `#select`, `data-testid="status-select"`, `class="select select-sm w-auto"`, `(change)="statusChange.emit(statuses[select.selectedIndex])"`, `>`, the `@for (status of statuses; track status) {`, the `<option [value]="status" [selected]="status === job().status">{{ status }}</option>`, `}`, `</select>`.*

Back to the list, and the card goes where the article was.

11. *In `job-list.html`, inside the `@for`, type the six `<app-job-card` lines from the slide.*
12. *In `job-list.ts`, below the `../../job` import, type `import { JobCard } from '../../job-card/job-card';`, change `imports: [DatePipe],` to `imports: [JobCard],`, and delete `logJob`. Keep `statuses` for now, the inline stats still use it. Type `updateStatus(id: string, status: JobStatus): void {`, `this.jobs.update((jobs) => jobs.map((job) => (job.id === id ? { ...job, status } : job)));`, `}`.*

*In the browser, click All first, so every card is visible. Then change Northwind Robotics from applied to interview.*

The badge changes, and the counts go from 3 applied to 2, and 2 interviews to 3. One signal update, and both follow.

Clicking the dropdown also highlights the card, because the click bubbles up and emits `picked`. It's harmless, so I'm leaving it.

Now the search box.

13. *Open `src/app/search-box/search-box.ts`. Add `model` to the import. Replace the generated template with the backticks and the nine `<input>` lines from the slide. In the class, type `readonly query = model('');`.*
14. *In `job-list.ts`, below the `JobCard` import: `import { SearchBox } from '../../search-box/search-box';`, add `SearchBox` to `imports`, type `readonly query = signal('');` below `filter`.*
15. *In `filtered`, keep `const filter = this.filter();` and replace the `return` line with the six lines from the slide: the `query` line and the `return this.jobs().filter(` with both conditions.*
16. *In `job-list.html`, below the stats markup, type `<app-search-box [(query)]="query" />`.*

*Type "blue" in the search box.*

One card, Bluefern. Clear it, all eight.

The stats bar is the same `input.required` pattern as the card, so I'm pasting it.

17. *Paste the whole `stats-bar.ts` from the Part 4 snippet in `snippets/` over the generated file.*
18. *In `job-list.html`, delete the inline stats markup and type `<app-stats-bar [counts]="counts()" />`. In `job-list.ts`, delete `protected readonly statuses = JOB_STATUSES;`, type the `StatsBar` import below the `seed-jobs` import and make it `imports: [JobCard, SearchBox, StatsBar],`.*

Same screen as before, just three components now instead of one big template.

*This state is `part-4`.*

--

## ⚠️ You will see this in old code

<div style="display:flex;flex-direction:column;gap:0.4rem;text-align:left">
<div style="border-left:4px solid #EA4335;padding-left:1rem">

**Old**

```typescript
@Input({ required: true }) job!: Job;
@Input() highlighted = false;
@Output() statusChange = new EventEmitter<JobStatus>();
@Output() picked = new EventEmitter<void>();

// two-way binding: an input plus a matching "Change" output
@Input() query = '';
@Output() queryChange = new EventEmitter<string>();
```

</div>
<div style="border-left:4px solid #34A853;padding-left:1rem">

**Now**

```typescript
readonly job = input.required<Job>();
readonly highlighted = input(false);
readonly statusChange = output<JobStatus>();
readonly picked = output<void>();
// ...
readonly query = model('');
```

</div>
</div>

Note:
Decorator inputs and outputs: `@Input()`, `@Output()` with an `EventEmitter`, and for two-way binding an input plus a matching `Change` output.

Most existing code looks like this. The catch: a decorator input isn't a signal, so a `computed` can't track it.

The parent template doesn't change at all.

*20 seconds.*

---

# Part 5

## Routing

Note:
*Budget for Part 5: 12 minutes.*

Part five. Right now our app is one page. Real apps have URLs.

We'll add three pages: the list at the root, a detail page at `/jobs/` and an id, and an add page. The detail and add pages are loaded lazily, only when you visit them. And the id from the URL arrives in the component as a plain input.

--

## Routes are a list

```typescript
import { Routes } from '@angular/router';
import { JobList } from './pages/job-list/job-list';

export const routes: Routes = [
  { path: '', component: JobList },
  {
    path: 'jobs/new',
    loadComponent: () => import('./pages/job-add/job-add').then((m) => m.JobAdd),
  },
  {
    path: 'jobs/:id',
    loadComponent: () => import('./pages/job-detail/job-detail').then((m) => m.JobDetail),
  },
  { path: '**', redirectTo: '' },
];
```

<small>First match wins. `:id` is a parameter. `loadComponent` splits the page into its own file.</small>

Note:
This is `app.routes.ts`, and it's an array. Each route is a path and what to show.

Empty path, the list. That's our home page.

`jobs/new` and `jobs/:id` use `loadComponent` instead of `component`. That's a dynamic import. The build puts each of those pages in its own JavaScript file, and the browser only downloads it when you navigate there. Lazy loading, in one line per route.

The colon in `:id` makes it a parameter. `/jobs/2`, `/jobs/7`, anything.

Order matters. The router takes the first match. `jobs/new` comes before `jobs/:id`, or "new" would be treated as an id.

And the double star catches everything else and sends it home.

--

## Turn it on, give it a place

```typescript
export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes, withComponentInputBinding()),
  ],
};
```

```html
<app-header />
<router-outlet />
```

<small>`withComponentInputBinding()` passes route parameters to component inputs. `<router-outlet />` is where the page renders.</small>

Note:
The router was already in our config from `ng new`. We add one option: `withComponentInputBinding()`. With it, a route parameter like `id` is passed straight into a component input called `id`. You'll see why that's nice in two slides.

And in `app.html`, `<app-job-list />` becomes `<router-outlet />`. That's the slot where the router puts whatever page matches the URL. The header stays above it on every page.

`RouterOutlet` goes into the `imports` of `App`, like any other component.

--

## Links

```html
<nav class="ml-auto flex gap-2">
  <a
    class="btn btn-ghost"
    routerLink="/"
    routerLinkActive="btn-primary"
    [routerLinkActiveOptions]="{ exact: true }"
  >
    Applications
  </a>
  <a class="btn btn-ghost" routerLink="/jobs/new" routerLinkActive="btn-primary">
    Add application
  </a>
</nav>
```

```html
<a data-testid="job-link" class="link link-hover" [routerLink]="['/jobs', job().id]">
  {{ job().company }}
</a>
```

<small>`routerLink` navigates without a page reload. `[routerLink]` with an array builds the URL from parts.</small>

Note:
In the header, two links. `routerLink` instead of `href`. The difference: `href` reloads the whole page, `routerLink` just swaps what's in the outlet. Your signals, your state, everything stays.

`routerLinkActive` adds a class when that link's route is active. Here, daisyUI's `btn-primary`.

The `exact: true` on the home link matters. Without it, `/` counts as active on every page, because every URL starts with a slash.

And in the card, the company name becomes a link. `[routerLink]` in square brackets, because it's an expression: an array of `/jobs` and the id. The router joins them into `/jobs/2`.

--

## The URL parameter is an input

```typescript
export class JobDetail {
  readonly id = input.required<string>();
  readonly job = computed(() => SEED_JOBS.find((job) => job.id === this.id()));
  // ...
}
```

```html
<main class="mx-auto max-w-3xl p-6">
  @if (job(); as found) {
    <article class="card bg-base-200 shadow">
      <!-- ... -->
    </article>
  } @else {
    <p>Application not found</p>
  }
  <a class="btn mt-4" routerLink="/">Back to list</a>
</main>
```

<small>`id` is filled from `:id`. `job` is a computed, so a new URL means a new lookup. `as found` names the result.</small>

Note:
This is the payoff of `withComponentInputBinding`.

The route is `jobs/:id`, so the component gets an input called `id`. No router service, no subscriptions. It's just an input, and inputs are signals.

So `job` is a `computed` over `id()`. Find the job with that id in the seed data. Navigate from one job to another, the input changes, the computed recomputes.

In the template, `@if (job(); as found)`. If there is a job, call it `found` inside the block. If there isn't, say so. I called it `found` and not `job` so it doesn't hide the `job` signal.

And the Back link sits outside the `@if`, so it's there either way.

--

## 🎬 Demo: three pages, lazy loaded

<small>Cut to terminal, then editor. What viewers see:</small>

1. Two pages generated: `pages/job-detail` and `pages/job-add`
<!-- .element: class="fragment" -->

2. Routes, the outlet, and header links: click between List and Add
<!-- .element: class="fragment" -->

3. Click a company: `/jobs/2`, the detail page. Network tab shows a separate chunk
<!-- .element: class="fragment" -->

4. `/jobs/999`: "Application not found"
<!-- .element: class="fragment" -->

Note:
*Cut to the terminal, in the project root.*

1. *Run `npx ng generate component pages/job-detail --style=none --skip-tests`.*
2. *Run `npx ng generate component pages/job-add --style=none --skip-tests`.*

*Switch to the editor.*

Routes first.

3. *Open `src/app/app.routes.ts`. Type `import { JobList } from './pages/job-list/job-list';`, open the array, and type the four routes from the slide: the `''` route, the `jobs/new` and `jobs/:id` routes with `loadComponent`, and `{ path: '**', redirectTo: '' },`, then `];`.*
4. *Open `src/app/app.config.ts`. Add `withComponentInputBinding` to the router import and change the provider to `provideRouter(routes, withComponentInputBinding()),`. When you save, format on save also adds a comma after the `]`.*
5. *Open `src/app/app.ts`. Delete the `JobList` import. Above the `Header` import, type `import { RouterOutlet } from '@angular/router';`, and set `imports: [Header, RouterOutlet],`.*
6. *Open `src/app/app.html`. Replace `<app-job-list />` with `<router-outlet />`.*

Same screen. But now the list is there because the URL is `/`, not because we hardcoded it.

7. *Open `src/app/header/header.ts`. Type `import { RouterLink, RouterLinkActive } from '@angular/router';` and add `imports: [RouterLink, RouterLinkActive],` above `selector`.*
8. *In the template, below the `<h1>`, type `<nav class="ml-auto flex gap-2">`, the eight lines of the Applications link, the three lines of the Add application link, and `</nav>`.*
9. *Open `src/app/pages/job-add/job-add.html`. Replace the generated `<p>` with `<h2 class="mx-auto max-w-3xl p-6 text-2xl font-bold">Add application</h2>`.*

*Click Add application, then Applications.*

The URL changes, the page changes, no reload. And only the active link is highlighted.

Now the detail page.

10. *Open `src/app/pages/job-detail/job-detail.ts`. Add `computed, input` to the generated import. Type the `DatePipe`, `RouterLink`, `JobStatus` and `SEED_JOBS` imports. Set `imports: [DatePipe, RouterLink],`.*
11. *In the class, type `readonly id = input.required<string>();` and `readonly job = computed(() => SEED_JOBS.find((job) => job.id === this.id()));`.*
12. *Below them, leave one empty line, then paste the `statusClass` map from the Part 5 snippet in `snippets/`.*
13. *Open `job-detail.html`. Replace the generated `<p>` with the `<main class="mx-auto max-w-3xl p-6">` wrapper and the `<article>` display block from the Part 5 snippet. Do not save yet.*

The display block is the same interpolation, date pipe and class binding we typed in Part 2, so I pasted it. The routing parts I type.

14. *Above the pasted `<article>`, type `@if (job(); as found) {`. Below it, type `} @else {`, `<p>Application not found</p>`, `}`, then `<a class="btn mt-4" routerLink="/">Back to list</a>` before `</main>`. Now save.*

And the card needs the link.

15. *Open `src/app/job-card/job-card.ts`. Type `import { RouterLink } from '@angular/router';` and set `imports: [DatePipe, RouterLink],`.*
16. *In `job-card.html`, wrap the company in `<a data-testid="job-link" class="link link-hover" [routerLink]="['/jobs', job().id]">` and `</a>`, each on its own line inside the `<h2>`, with `{{ job().company }}` on the line between them.*

*Open DevTools, Network tab, filter to JS. Click Bluefern Analytics.*

`/jobs/2`, the detail page. And look at the Network tab: a new JavaScript file just downloaded. That's the lazy chunk for the detail page. You didn't pay for it until you came here.

*Type `/jobs/999` in the address bar.*

Application not found, and the Back link still works.

One thing to be aware of. The detail page still reads the seed data. So if you change a status in the list and then open that job, the detail page shows the old status. They're two separate copies of the data. We fix that properly in the next Part, with a service and a real API.

*This state is `part-5`.*

--

## ⚠️ You will see this in old code

<div style="display:flex;flex-direction:column;gap:0.4rem;text-align:left">
<div style="border-left:4px solid #EA4335;padding-left:1rem">

**Old**

```typescript
export class JobDetailComponent implements OnInit {
  job?: Job;

  constructor(private route: ActivatedRoute) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    this.job = SEED_JOBS.find((job) => job.id === id);
  }
}
```

</div>
<div style="border-left:4px solid #34A853;padding-left:1rem">

**Now**

```typescript
provideRouter(routes, withComponentInputBinding()),
```

```typescript
export class JobDetail {
  readonly id = input.required<string>();
  readonly job = computed(() => SEED_JOBS.find((job) => job.id === this.id()));
  // ...
}
```

</div>
</div>

Note:
The classic way: inject `ActivatedRoute` and read `snapshot.paramMap` in `ngOnInit`.

The trap: a snapshot is read once. Go from job 2 to job 3, Angular reuses the component, and you still see job 2. That's why old code subscribes to `paramMap`.

With input binding, a new URL just flows through.

*20 seconds.*

---

# Part 6

## Services and data

Note:
*Budget for Part 6: 14 minutes.*

Part six. We've had two copies of the data since the last Part, one in the list and one in the detail page. Time to fix that, and to stop using a TypeScript file as a database.

We'll write one service that talks to the API. Every component that needs jobs asks that service. And we'll handle the two things tutorials love to skip: loading, and errors.

--

## A service is one shared class

```bash
npx ng generate service jobs-api
```

```typescript
import { Service } from '@angular/core';

@Service()
export class JobsApi {}
```

```typescript
protected readonly api = inject(JobsApi);
```

<small>`@Service()` makes one instance for the whole app. `inject()` hands it to any component that asks.</small>

Note:
A service in Angular is just a class that isn't a component. No template. It holds data or logic that several components share.

`npx ng generate service jobs-api` writes this. Look at the decorator: `@Service()`. That's what the CLI generates today, and it's the short form of what you'll see in older code. It means: make one instance of this class for the whole app, and create it the first time someone asks.

And asking is `inject()`. One line, as a class field: `inject(JobsApi)`. Angular finds or creates the instance and hands it over. That's dependency injection, and it's how every Angular app shares things. The HTTP client, the router, your own services.

The file is `jobs-api.ts`, class `JobsApi`. No `.service` suffix, same rule as components.

--

## `httpResource`: data as a signal

```typescript
import { HttpClient, httpResource } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { API_URL, Job, JobStatus, NewJob } from './job';

@Service()
export class JobsApi {
  private readonly http = inject(HttpClient);

  readonly jobs = httpResource<Job[]>(() => `${API_URL}/jobs`, { defaultValue: [] });

  job(id: () => string) {
    return httpResource<Job>(() => `${API_URL}/jobs/${id()}`);
  }
  // ...
}
```

<small>`value()`, `status()`, `error()`, `isLoading()`, `reload()`. All signals except `reload`.</small>

Note:
Here's the reading side.

`httpResource` takes a function that returns a URL, and gives you back a resource. A resource is a bundle of signals: `value()` for the data, `status()` for where it's at, `error()` if it failed, `isLoading()` while it's fetching.

`jobs` fetches `/jobs` as soon as the service is created. `defaultValue: []` means `value()` is an empty array instead of `undefined` while it loads, so the type is plain `Job[]`.

`job(id)` takes a function, not a string. That matters. The URL function reads `id()`, a signal. If the id changes, the URL changes, and the resource fetches again by itself. Same reactivity as `computed`, but for HTTP.

And notice there's no `provideHttpClient()` anywhere in our config. In current Angular, `HttpClient` is available without it.

--

## Writing: `HttpClient`, then reload

```typescript
async add(job: NewJob): Promise<Job> {
  const added = await firstValueFrom(this.http.post<Job>(`${API_URL}/jobs`, job));
  this.jobs.reload();
  return added;
}

async updateStatus(id: string, status: JobStatus): Promise<Job> {
  const updated = await firstValueFrom(this.http.patch<Job>(`${API_URL}/jobs/${id}`, { status }));
  this.jobs.reload();
  return updated;
}
```

<small>Resources are for reading. For POST and PATCH, use `HttpClient` directly, then `reload()` the list.</small>

Note:
Resources are for reading data. For writing, you use `HttpClient` directly.

`this.http.post` returns an RxJS Observable. `firstValueFrom` turns it into a Promise, so we can `await` it like any `fetch` call. If you come from React or Node, this will feel familiar.

After the write succeeds, `this.jobs.reload()`. The list fetches again from the server, and everything that reads `jobs` updates. The server stays the source of truth.

If the request fails, the `await` throws, `reload` never runs, and the error goes back to whoever called. That's on purpose. The caller decides what to tell the user.

--

## Loading, error, data

```html
@if (api.jobs.status() === 'loading') {
  <p class="text-center opacity-70">Loading applications</p>
} @else if (api.jobs.error()) {
  <div role="alert" class="alert alert-error">
    <span>Could not reach the API. Run <code>npm start</code> and reload the page.</span>
  </div>
} @else {
  <!-- ... -->
}
```

```typescript
const jobs = this.api.jobs.hasValue() ? this.jobs() : [];
```

- Check `error()` before you read `value()`. In the error state, `value()` throws
<!-- .element: class="fragment" -->

- `status() === 'loading'`, not `isLoading()`: `isLoading()` is also true while reloading, and would blank the list on every save
<!-- .element: class="fragment" -->

Note:
Three states, three branches. Loading, error, data.

Two things here that will bite you if nobody tells you.

First. In the error state, reading `value()` doesn't return undefined. It throws. So the template checks `error()` before anything reads the value. And our `computed`s, `filtered` and `counts`, guard with `hasValue()` first. That's the one-liner at the bottom.

Second. We show the loading text on `status() === 'loading'`, not on `isLoading()`. `isLoading()` is also true during a reload. So every time you change a status, the whole list would flash to "Loading" and back. With `status() === 'loading'`, you only see it on the very first load. On a reload, the old list stays until the new one arrives.

--

## A failed save tells the user

```typescript
readonly saveError = signal('');
// ...
async updateStatus(id: string, status: JobStatus): Promise<void> {
  this.saveError.set('');
  try {
    await this.api.updateStatus(id, status);
  } catch {
    this.saveError.set('Could not save the change. Is the API running?');
  }
}
```

```html
@if (saveError()) {
  <div role="alert" class="alert alert-warning mb-4" data-testid="save-error">
    <span>{{ saveError() }}</span>
  </div>
}
```

<small>Angular doesn't catch a promise returned from an event handler. If you don't catch it, the user sees nothing.</small>

Note:
And the list's `updateStatus` now calls the service.

It's `async`, and it catches. Here's why. When a template event handler returns a promise that fails, Angular doesn't handle it for you. You'd get an error in the console and nothing on screen. The user changes a status, it silently doesn't save.

So we catch it, and put a message in a signal. The template shows it in a warning above the list, and the list stays where it is.

--

## The detail page, on the same service

```typescript
export class JobDetail {
  readonly id = input.required<string>();
  readonly job = inject(JobsApi).job(this.id);
  // ...
}
```

```html
@if (job.isLoading()) {
  <p>Loading application</p>
} @else if (job.error()) {
  <p>Application not found</p>
} @else if (job.value(); as found) {
  <article class="card bg-base-200 shadow">
    <!-- ... -->
  </article>
}
```

<small>Pass the `id` signal itself, not `id()`. A 404 lands in `error()`.</small>

Note:
The detail page gets a lot shorter.

`inject(JobsApi).job(this.id)`. Notice I pass `this.id`, the signal, not `this.id()`, its current value. The resource reads it inside its URL function, so when the id changes, it fetches the new job.

In the template, the same three branches. Loading, error, value. And a 404 from the server lands in `error()`, so "Application not found" covers an unknown id for free.

Here `isLoading()` is fine, because this resource never reloads.

--

## 🎬 Demo: from seed data to the API

<small>Cut to terminal, then editor. What viewers see:</small>

1. `npx ng generate service jobs-api`, then `jobs`, `job()`, `add()`, `updateStatus()`
<!-- .element: class="fragment" -->

2. The list loads from `GET /jobs`. Change a status: `PATCH`, then `GET`, and the list stays on screen
<!-- .element: class="fragment" -->

3. Reload the page: the status change is still there. It's in `db.json`
<!-- .element: class="fragment" -->

4. The detail page shows the new status
<!-- .element: class="fragment" -->

5. API stopped: the error alert
<!-- .element: class="fragment" -->

Note:
*Reset first: git restore db.json, and clear the job-tracker.filter key in localStorage (or use a fresh browser profile).*

*Cut to the terminal, in the project root. `npm start` is running in another tab.*

1. *Run `npx ng generate service jobs-api`.*

*Switch to the editor. Open `src/app/jobs-api.ts`.*

2. *Type `import { HttpClient, httpResource } from '@angular/common/http';`. Add `inject` to the generated import: `import { inject, Service } from '@angular/core';`. Type `import { firstValueFrom } from 'rxjs';` and `import { API_URL, Job, JobStatus, NewJob } from './job';`.*
3. *The generated class is one line, `export class JobsApi {}`: put the cursor between the braces and press Enter. In the class, type `private readonly http = inject(HttpClient);` and `` readonly jobs = httpResource<Job[]>(() => `${API_URL}/jobs`, { defaultValue: [] }); ``.*
4. *Type the three `job()` lines: `job(id: () => string) {`, `` return httpResource<Job>(() => `${API_URL}/jobs/${id()}`); ``, `}`.*
5. *Type the five `add()` lines and the five `updateStatus()` lines from the slide.*

That's the whole service. Now the list uses it.

6. *Open `src/app/pages/job-list/job-list.ts`. Add `inject` to the core import. Change the job import to `import { JOB_STATUSES, JobStatus, StatusFilter } from '../../job';`. Delete the `SEED_JOBS` import. Below the `JobCard` import, type `import { JobsApi } from '../../jobs-api';`.*
The build is red now. It goes red a few more times in this Part, while a change is half typed, and it's green again once the listed steps are done. That's expected.

7. *Replace the `jobs` signal with `protected readonly api = inject(JobsApi);` and `readonly jobs = this.api.jobs.value;`. Below `query`, type `readonly saveError = signal('');`.*

`jobs` is now the resource's value signal. Everything that read `jobs()` before keeps working.

8. *In `filtered`, type `const jobs = this.api.jobs.hasValue() ? this.jobs() : [];` below the `query` line, and change `return this.jobs().filter(` to `return jobs.filter(`.*
9. *In `counts`, type the same `hasValue()` line below the `counts` record, and change the loop to `for (const job of jobs) {`.*
10. *Replace `updateStatus` with the seven lines from the slide, keeping its closing `}`: `async updateStatus(id: string, status: JobStatus): Promise<void> {`, `this.saveError.set('');`, `try {`, `await this.api.updateStatus(id, status);`, `} catch {`, `this.saveError.set('Could not save the change. Is the API running?');`, `}`.*
11. *Open `job-list.html`. At the top of `<main>`, type `@if (api.jobs.status() === 'loading') {`, `<p class="text-center opacity-70">Loading applications</p>`, `} @else if (api.jobs.error()) {`, `<div role="alert" class="alert alert-error">`, the `<span>Could not reach the API. Run <code>npm start</code> and reload the page.</span>`, `</div>`, then `} @else {`. Right above `</main>`, type the `}` that closes the `@else`. Do not save yet.*
12. *Inside the `@else`, type the five `saveError()` lines from the slide: `@if (saveError()) {`, the `<div role="alert" class="alert alert-warning mb-4" data-testid="save-error">`, `<span>{{ saveError() }}</span>`, `</div>`, `}`, then one empty line. Now save.*
13. *Look at the result of the save: the editor re-indented the existing stats bar, search box, filter buttons and grid, inside the `@else`.*

*Open DevTools, Network tab, filter to Fetch/XHR. Reload.*

There's `GET /jobs`, and the list comes from the API now. Same eight jobs, because `db.json` has the same data.

*Click All if a filter is active. Change Mossbyte Games to interview.*

A `PATCH`, then a `GET`. And the list never disappeared while the reload ran. That's the `status() === 'loading'` check doing its job.

*Reload the page.*

Still interview. It's saved in `db.json` now, on disk.

Now the detail page.

14. *Open `src/app/pages/job-detail/job-detail.ts`. Change the core import to `import { Component, inject, input } from '@angular/core';`. Delete the `SEED_JOBS` import, type `import { JobsApi } from '../../jobs-api';`.*
15. *Replace the `computed` lookup with `readonly job = inject(JobsApi).job(this.id);`.*
16. *Open `job-detail.html`. First, at the bottom, cut `<p>Application not found</p>` and delete the `} @else {` line above it, keeping one closing `}`. Then replace `@if (job(); as found) {` with `@if (job.isLoading()) {`, `<p>Loading application</p>`, `} @else if (job.error()) {`, paste `<p>Application not found</p>`, then `} @else if (job.value(); as found) {`. Save.*
17. *Delete `src/app/seed-jobs.ts`. Nothing imports it anymore.*

*Click Mossbyte Games.*

The detail page says interview. One source of truth, finally.

*With the Network tab open, reload the page on `/jobs/6`.*

Two requests: `GET /jobs/6`, and also `GET /jobs`. On a fresh page load, the detail page is the first thing to inject the service, and the service creates its `jobs` resource right then, so the list loads too. Harmless, just so you know where it comes from.

Last, what happens when the API is down.

*In the terminal, stop `npm start` with `Ctrl+C`. Start only the dev server with `npx ng serve`. Reload the list page.*

The red alert. Could not reach the API. No crash, no blank page, no cryptic error. 

*Stop `ng serve` and run `npm start` again. Reload.*

*This state is `part-6`.*

--

## ⚠️ You will see this in old code

<div style="display:flex;flex-direction:column;gap:0.4rem;text-align:left">
<div style="border-left:4px solid #EA4335;padding-left:1rem">

**Old**

```typescript
@Injectable({ providedIn: 'root' })
export class JobsService {
  constructor(private http: HttpClient) {}
  getJobs() {
    return this.http.get<Job[]>(`${API_URL}/jobs`);
  }
}

export class JobListComponent implements OnInit {
  jobs: Job[] = [];
  constructor(private jobsService: JobsService) {}
  ngOnInit() {
    this.jobsService.getJobs().subscribe((jobs) => (this.jobs = jobs));
  }
}
```

</div>
<div style="border-left:4px solid #34A853;padding-left:1rem">

**Now**

```typescript
@Service()
export class JobsApi {
  private readonly http = inject(HttpClient);

  readonly jobs = httpResource<Job[]>(() => `${API_URL}/jobs`, { defaultValue: [] });
  // ...
}
```

</div>
</div>

Note:
You'll see this everywhere. `@Injectable` with `providedIn: 'root'`, which `@Service()` is short for. The service arrives through the constructor. And `subscribe` in `ngOnInit` writes into a plain field, with no loading or error state unless you add them by hand.

Below, one resource gives you all three as signals.

*20 seconds.*

---

# Part 7

## Signal Forms

Note:
*Budget for Part 7: 12 minutes.*

Part seven, the last build Part. The Add application page is still just a heading. Let's give it a real form.

Validation, error messages that show at the right time, a submit that won't fire twice, and a save to the API. All with Signal Forms, which are the newest forms API in Angular, and stable in 22.

--

## A form is a signal plus a schema

```typescript
readonly model = signal<NewJob>({
  company: '',
  role: '',
  location: '',
  status: 'applied',
  appliedOn: formatDate(new Date(), 'yyyy-MM-dd', 'en-US'),
  notes: '',
});

readonly jobForm = form(this.model, (path) => {
  required(path.company, { message: 'Company is required' });
  required(path.role, { message: 'Role is required' });
  minLength(path.role, 2, { message: 'Role must be at least 2 characters' });
  required(path.appliedOn, { message: 'Date is required' });
});
```

<small>`model` holds the data. `form()` adds the rules. Import from `@angular/forms/signals`.</small>

Note:
This is the whole idea. A form is a signal plus a schema.

The signal is `model`. A plain object shaped like `NewJob`. Empty strings, status `applied`, and today's date. `formatDate` from `@angular/common` gives us local time. `toISOString` would use UTC, and around midnight it'd be off by a day.

Then `form()`. It takes the model and a schema function. The schema says which rules apply to which field. `path.company` is the company field. `required`, `minLength`, each with the message the user sees.

The type of the model becomes the type of the form. Typo a field name, and TypeScript tells you.

Import all of this from `@angular/forms/signals`, not `@angular/forms`. That's the one people get wrong.

--

## Bind a field, show its errors

```html
<label class="fieldset">
  <span class="fieldset-legend">Company</span>
  <input class="input w-full" data-testid="company-input" [formField]="jobForm.company" />
  @if (jobForm.company().touched() && jobForm.company().invalid()) {
    @for (error of jobForm.company().errors(); track error.kind) {
      <span class="text-error" data-testid="field-error">{{ error.message }}</span>
    }
  }
</label>
```

- `[formField]` binds the input to the field, both ways
<!-- .element: class="fragment" -->

- `jobForm.company()` is the field's state: `touched()`, `invalid()`, `errors()`
<!-- .element: class="fragment" -->

- `touched()` keeps the errors quiet until the user has left the field
<!-- .element: class="fragment" -->

Note:
`[formField]="jobForm.company"`. That one binding connects the input to the field. Type in the input, the model signal updates. Set the model, the input updates.

Then the errors. Call the field, `jobForm.company()`, and you get its state, and everything in it is a signal. `touched()`: has the user been in this field and left. `invalid()`: does it have errors. `errors()`: the list of them, each with a `kind` and the `message` we wrote.

Why check `touched()`? Without it, the form opens with red text everywhere before the user has typed a thing. With it, the error shows when they leave the field empty. That's the difference between a form that feels helpful and one that feels like it's yelling at you.

`FormField` goes in the component's `imports`.

--

## `submit()` does the hard parts

```typescript
onSubmit(event: Event): void {
  event.preventDefault();
  submit(this.jobForm, async () => {
    this.saveError.set('');
    try {
      await this.api.add(this.model());
      await this.router.navigateByUrl('/');
    } catch {
      this.saveError.set('Could not save the application. Is the API running?');
    }
  });
}
```

- Marks every field touched, so every error shows
<!-- .element: class="fragment" -->

- Skips your action if the form is invalid
<!-- .element: class="fragment" -->

- Ignores a second submit while the first is running: `jobForm().submitting()`
<!-- .element: class="fragment" -->

- Doesn't catch errors for you. That's our `try`
<!-- .element: class="fragment" -->

Note:
The form calls `onSubmit` on its submit event. First, `preventDefault`, so the browser doesn't reload the page the old-fashioned way.

Then `submit(this.jobForm, action)`. And `submit` does more than it looks like.

It marks every field as touched. So if you hit Save on an empty form, every error shows at once.

If the form is invalid, it doesn't run your action at all. No `if (valid)` needed.

While your action runs, `jobForm().submitting()` is true. We bind the button's `disabled` to it. And if a second submit comes in while the first is still going, `submit` ignores it. No double saves.

What it doesn't do is catch errors. If the API is down, the promise rejects. So the action has its own `try`: save, navigate home, or show a message and keep what the user typed.

`router` is `inject(Router)`, the same way we injected the service. `navigateByUrl('/')` goes back to the list.

--

## 🎬 Demo: the Add application form

<small>Cut to editor. What viewers see:</small>

1. The model, the schema, and the first two fields typed; four more fields pasted
<!-- .element: class="fragment" -->

2. Save with an empty form: every error at once
<!-- .element: class="fragment" -->

3. A one-letter role: "Role must be at least 2 characters"
<!-- .element: class="fragment" -->

4. A valid save: back on the list, nine cards
<!-- .element: class="fragment" -->

5. API stopped: the save error, and the values stay
<!-- .element: class="fragment" -->

Note:
*Reset first: git restore db.json, and clear the job-tracker.filter key in localStorage (or use a fresh browser profile).*

*Cut to the editor, `src/app/pages/job-add/job-add.ts`. Browser on `/jobs/new` on the right.*

1. *Type `import { formatDate } from '@angular/common';`. Add `inject, signal` to the generated import: `import { Component, inject, signal } from '@angular/core';`.*
2. *Type `import { form, FormField, minLength, required, submit } from '@angular/forms/signals';`, `import { Router } from '@angular/router';`, `import { JOB_STATUSES, NewJob } from '../../job';`, `import { JobsApi } from '../../jobs-api';`.*
3. *Change `imports: []` to `imports: [FormField],`.*
4. *In the class, type `private readonly api = inject(JobsApi);`, `private readonly router = inject(Router);`, `protected readonly statuses = JOB_STATUSES;`, `readonly saveError = signal('');`.*
5. *Type `readonly model = signal<NewJob>({` and let the editor close it to `});`. Press Enter between the braces and paste the six properties from `snippets/part-7-job-add-model.ts`, from `company: '',` to `notes: '',`. Do not save before the paste: format on save would collapse the empty object.*

The initial values are just data, so I pasted them. The rules, I type.

6. *Type the six `jobForm` lines from the slide: `readonly jobForm = form(this.model, (path) => {`, the four validator calls, `});`.*

And the submit handler, before the template uses it.

7. *Still in `job-add.ts`, type the twelve `onSubmit` lines from the slide.*

Now the template.

8. *Open `job-add.html`. Below the heading, leave one empty line, then paste the `<main class="mx-auto max-w-3xl px-6 pb-6">` and `</main>` wrapper from `snippets/part-7-job-add-main.html`. Do not save `job-add.html` until step 14.*
9. *Inside `<main>`, type `<form class="grid gap-2" novalidate (submit)="onSubmit($event)">` and the `</form>` below it (the editor adds it for you).*

`novalidate` switches off the browser's own validation bubbles, so Signal Forms can show our messages instead.

10. *Type the nine company field lines from the slide: `<label class="fieldset">`, the legend `<span>`, the `<input>` with `[formField]="jobForm.company"`, the `@if`, the `@for`, the error `<span>`, two closing `}`, `</label>`.*
11. *Type the role field the same way, with `Role`, `data-testid="role-input"` and `jobForm.role` in place of the company names.*
12. *Below the Role field, after one empty line, paste the Location, Status, Applied on and Notes fields from `snippets/part-7-job-add-fields.html`.*

Same pattern four more times, so they're pasted. The status one is a `<select>` with a `@for` over the statuses, and `[formField]` works on it just the same.

13. *Type the submit button, three lines: `<button class="btn btn-primary" data-testid="submit-button" [disabled]="jobForm().submitting()">`, `Save application`, `</button>`, after one empty line. `</form>` is already there from step 9.*
14. *Inside `<main>`, between `<main ...>` and `<form ...>`, type the five `saveError()` lines and one empty line, then save: `@if (saveError()) {`, `<div role="alert" class="alert alert-warning mb-4" data-testid="save-error">`, `<span>{{ saveError() }}</span>`, `</div>`, `}`.*

*In the browser, click Save application with the form empty.*

Company is required. Role is required. Every field marked touched at once, and nothing was sent. Check the Network tab: no `POST`.

*Type "Pinecrest Studio" as the company, "F" as the role, then click outside the role field.*

Role must be at least 2 characters. That's the `minLength` rule.

*Change the role to "Frontend Developer", location "Remote", click Save application.*

Back on the list. A `POST`, then the reload. Nine applications.

And if you don't see the new card, check the filter. It's still saved from Part 3, so if you were on Interview, a new `applied` job is hidden. Click All.

*Click All if needed. Show the new Pinecrest Studio card.*

Last check: what if the save fails.

*Stop `npm start`, run `npx ng serve`. Open Add application, fill company and role, click Save application.*

Could not save the application. And the values are still in the form, so nothing is lost when the API comes back.

*Stop `ng serve`, run `npm start` again.*

*This state is `part-7`. That's the whole app.*

--

## ⚠️ You will see this in old code

<div style="display:flex;flex-direction:column;gap:0.4rem;text-align:left">
<div style="border-left:4px solid #EA4335;padding-left:1rem">

**Old**

```typescript
private fb = inject(FormBuilder);

jobForm = this.fb.group({
  company: ['', Validators.required],
  role: ['', [Validators.required, Validators.minLength(2)]],
});
```

```html
<form [formGroup]="jobForm" (ngSubmit)="onSubmit()">
  <input formControlName="company" />
  <span *ngIf="jobForm.controls.company.touched && jobForm.controls.company.invalid">
    Company is required
  </span>
</form>
```

</div>
<div style="border-left:4px solid #34A853;padding-left:1rem">

**Now**

```typescript
readonly jobForm = form(this.model, (path) => {
  required(path.company, { message: 'Company is required' });
  required(path.role, { message: 'Role is required' });
  minLength(path.role, 2, { message: 'Role must be at least 2 characters' });
  // ...
});
```

```html
<input class="input w-full" data-testid="company-input" [formField]="jobForm.company" />
```

</div>
</div>

Note:
Reactive forms, which most Angular apps at work use today: `FormBuilder`, a control per field, `Validators`, and `formControlName` in the template.

The difference: there the form owns the data. In Signal Forms, your signal owns the data, and the form adds rules on top.

Same ideas, touched, invalid, errors. Different shape.

*20 seconds.*

---

<!-- .slide: style="font-size: 0.6em;" -->

## Cheat sheet

| You want | Angular 22 | In old code |
|---|---|---|
| A component | `@Component` in `user.ts`, `class User` | `user.component.ts`, NgModules |
| Loop, condition | `@for (x of xs; track x.id)`, `@if`, `@empty` | `*ngFor`, `*ngIf` |
| State | `signal()`, `.set()`, `.update()` | plain fields + zone.js, `BehaviorSubject` |
| Derived state | `computed()`, `linkedSignal()` | getters, `combineLatest` |
| Parent to child, child to parent | `input()`, `output()`, `model()` | `@Input()`, `@Output()` + `EventEmitter` |
| Route parameter | `withComponentInputBinding()` + `input()` | `ActivatedRoute` snapshot |
| Shared service | `@Service()` + `inject()` | `@Injectable({ providedIn: 'root' })`, constructor |
| Load data | `httpResource()` | `subscribe` in `ngOnInit` |
| Forms | `form()`, `[formField]`, `submit()` | `FormGroup`, `formControlName` |

Note:
*Budget for the wrap-up: 3 minutes.*

Here's the whole course on one screen. Pause the video and take a screenshot if you want it.

The middle column is what you write today. The right column is what you'll read in existing code. If you're heading into an interview, being able to explain both, and why the middle one exists, is worth a lot.

*Hold still for two seconds so they can pause.*

--

## What we skipped, and where to learn it

- **Testing:** the repository has unit tests for every Part (`npm test`) and an end-to-end test (`npm run e2e`). Read them
<!-- .element: class="fragment" -->

- **SSR, deployment, state management libraries, Angular Material, custom directives and pipes, animations:** angular.dev, when you need them
<!-- .element: class="fragment" -->

- **Signals in depth:** `linkedSignal`, `httpResource`, and Signal Forms each have a full video on this channel
<!-- .element: class="fragment" -->

- **The book:** [Mastering Angular Signals](https://leanpub.com/mastering-angular-signals/c/V22LAUNCH), the Angular v22 edition. Same APIs as this course, in depth, with one runnable app per chapter
<!-- .element: class="fragment" -->

Note:
90 minutes means choices. Here's what I left out on purpose.

Testing. Every Part in the repository has unit tests, and there's one end-to-end test that clicks through the whole app. They're not typed in this video, but they're short, and reading them is a great way to see how the pieces get tested.

Server-side rendering, deployment, state management libraries, Angular Material, custom directives and pipes, animations. All good, none of it day-one. The docs at angular.dev cover each one well, so learn them when a project needs them.

*[CONFIRM]* If you want to go deeper on signals, I have full videos on `linkedSignal`, on `httpResource`, and on Signal Forms on this channel.

And if you want all of it in one place, I wrote a book on it, Mastering Angular Signals. It's updated for Angular 22, so it uses the same APIs you just typed: signals, `computed`, `linkedSignal`, `httpResource`, Signal Forms, the `@Service` decorator. Where this course gave each of those ten minutes, the book gives each one a chapter, with a runnable app per chapter, plus testing, performance, and migrating an RxJS codebase, which we skipped today. Link in the description.

--

## Next video: Angular with AI

### Build Angular Apps with AI: Angular MCP Server and Agent Skills

- Remember the `CLAUDE.md` and `.mcp.json` from `ng new`? That's where it starts
<!-- .element: class="fragment" -->

- Same Job Tracker app, one new feature, built with an AI agent that knows current Angular
<!-- .element: class="fragment" -->

<small>Out one week after this one. Subscribe so you don't miss it.</small>

Note:
In Part 1 I told you the last `ng new` question sets up AI tools, and then we ignored it for 90 minutes.

The next video is about exactly that. Build Angular Apps with AI: the Angular MCP server and agent skills.

Here's the thing. Ask an AI assistant with no Angular context to add a feature, and you often get exactly the old code from the right side of that cheat sheet. NgModules, `*ngIf`, constructor injection.

So in the next one, we take this same Job Tracker app and build a new feature with an agent that has the Angular MCP server and the official Angular skills. And then we review its code against everything you learned today.

*[CONFIRM]* It's out one week after this one.

---

## The one thing to remember

<!-- .slide: style="font-size: 0.8em;" -->

<div style="font-size:1.2em;text-align:center;margin-top:2rem;line-height:1.8">

Change a **signal**.<br/>
Angular updates **the components that read it**.

<br/>

Components, inputs, routes, resources, forms:<br/>
it's signals all the way down.

</div>

Note:
If you forget everything else from this video, keep this.

*Slowly.*

Change a signal. Angular updates the components that read it.

Inputs are signals. `model` is a signal. The route id arrived as a signal. `httpResource` gave us signals. The form was a signal plus a schema.

Once that clicks, modern Angular is a small framework.

*Pause. Then the closing slide.*

---

## Like + Subscribe + build something

<div style="display:flex;gap:3rem;align-items:start;justify-content:center;margin-top:2rem">

<div>

**Code for every Part:**<br/>
link in the description<br/>
`git restore --source=part-N -- src`

🌐 codewithahsan.dev<br/>
🐦 @codewith_ahsan

</div>

<div style="font-size:0.9em">

**Comment below:**<br/>
which Part clicked for you,<br/>
and which one needs a second watch?

<br/>

**Watch next:**<br/>
Build Angular Apps with AI: Angular MCP Server and Agent Skills

</div>

</div>

<!--
YouTube chapter timestamps (from the Part budgets; adjust to the final edit):

0:00 What you'll build
3:00 Part 1: Setup
11:00 Part 2: Components and templates
25:00 Part 3: Signals
39:00 Part 4: Component communication
49:00 Part 5: Routing
61:00 Part 6: Services and data
75:00 Part 7: Signal Forms
87:00 Wrap-up and what's next
-->

Note:
That's it. You went from `ng new` to a routed app with a real API and a validated form, in Angular 22, and you typed all of it.

If this helped, like the video and subscribe, it genuinely helps the channel. Tell me in the comments which Part clicked for you, and which one you're going to watch again.

The code for every Part is in the description, and `git restore --source=part-N -- src` puts any Part's finished code into your branch. Go build something with it, and I'll see you in the next one.
