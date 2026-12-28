---
course: "CHEM&121"
week: "5"
activity: "LAB 5"
title: "Graphing Heat-Trapping Gas Emissions in Excel for the Web"
label: "GRAPHING GUIDE"
---

*Your guide to the Lab 5 graphs in Excel for the web. Keep it open on your phone while you work on the laptop.*

**Why it matters:** these three graphs show which gases, and which human activities, are warming the planet, and how fast emissions have grown since 1990.

### Before you start

1. Download the Lab 5 spreadsheet from Canvas.
2. Go to **office.com** and sign in with your **Clark email**. Check the account icon in the top corner: it must be your Clark account, not a personal one.
3. Open **Excel**, choose **Upload**, and open the spreadsheet. Excel for the web saves to your OneDrive automatically.
4. Check the tabs along the bottom. There are three, one per graph.

<p class="watch"><strong>Watch out:</strong> the procedure's step to highlight the Year column is for the desktop app. In the browser, select only the gas columns, and you'll add the years in step 3.</p>

### Graphs 1 and 2: emissions by gas

Graph 1 uses the **U.S. GHG by gas** tab; Graph 2 uses **global GHG by gas**. GHGs are greenhouse gases, also called heat-trapping gases (HTGs).

1. **Select the gas columns only:** from the Carbon dioxide heading across to the last gas column and down to the last year. Don't select Year or the title and source lines above the table.
2. **Insert the chart:** Insert › Area › **Stacked Area**. Skip Recommended Charts; it won't offer a stacked area chart in the browser.
3. **Put years on the horizontal axis:** right-click the chart › **Select Data**. In the task pane, go to Data › Setup › Horizontal Axis › **Add field** › Add new field. Select the years only, with no heading, and click the green checkmark. The axis should change from 1, 2, 3… to 1990 onward.
4. **Chart title:** click the title and type **U.S. GHG Emissions** (Graph 2: **Global GHG Emissions**).
5. **Axis titles:** with the chart selected, open the Chart tab › Axis Titles:
   - Primary Horizontal › **Title Below Axis**: type *Year*.
   - Primary Vertical › **Rotated Title**: type *Emissions (million metric tons of CO₂ equivalents)*. You can copy the units from the Units line above the table.
6. **Optional:** double-click the vertical axis › Number › Category › **General** to drop the extra decimal places.

### Graph 3: global emissions by sector

The **global GHG by source** tab has six sectors and only a few years, so the browser plots it sideways. Build this one from a blank chart:

1. Click an empty cell away from the table, then Insert › Area › **Stacked Area**. A blank chart appears.
2. Right-click the chart › **Select Data** › Data › Setup › Horizontal Axis › **Add field**. Select the years only and click the green checkmark.
3. Click the existing **Series1**. Use the range button to select the **Energy** values, then the pencil to set its name to the **Energy** heading cell. Click the green checkmark each time.
4. **Add field** for each remaining sector (Agriculture, Land-use change and forestry, Industrial processes, Waste, International transport): select its values, then set its name to its heading.
5. Title: **Sources of Global GHG Emissions**. Add the same axis titles as Graphs 1 and 2.

<p class="check"><strong>Check each graph:</strong> years along the bottom (not 1, 2, 3…), one colored band per gas or sector, a chart title, and both axis titles with units.</p>

### Submit

1. Leave each chart in the workbook, on the same tab as its data.
2. In Excel: File › Save As › **Download a Copy** (.xlsx).
3. Upload the .xlsx to the Lab 5 follow-up questions in Canvas.
