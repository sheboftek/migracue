---
title: "Air Pressure in Claude and ChatGPT: MigraCue Pressure"
desc: "Ask Claude or ChatGPT when the air pressure drops where you are. MigraCue Pressure answers with the next 12 hours, the next days and a clear picture."
crumb: MigraCue Pressure
---
# MigraCue Pressure

Ask a question about the air pressure in your town and get the hour it starts to drop or climb, how much, and what the next days look like.

{{card}}

## What you can ask

- When does the air pressure drop in London today?
- Is the barometric pressure steady in Dubai tomorrow?
- What does the pressure do in Denver over the next three days?

Name a town or city. If several places share the name, add the country or state, as in "Portland, Oregon".

## Add it to Claude

1. Open [MigraCue Pressure in Claude's directory](https://claude.ai/directory/migracue-pressure) and add it from there. There is no account and nothing to pay.
2. In a chat, open **+**, then **Connectors**, and check that MigraCue Pressure is on.
3. Ask, for example, "When does the air pressure drop in London today?"

If the page doesn't open for you, go to [Connectors in Claude](https://claude.ai/customize/connectors), choose **Add custom connector** and paste this address: `https://tools.migracue.app/mcp`

To remove it, open the Connectors page and delete it there.

## Add it to ChatGPT

1. Open [Plugins in ChatGPT](https://chatgpt.com/plugins). Your plan needs to allow custom MCP servers.
2. Choose **Add**, then **Add custom MCP server**.
3. Enter the name `MigraCue Pressure` and the address `https://tools.migracue.app/mcp`.
4. Under **Authentication**, choose **No authentication**. Then create and connect it.

To remove it, open it in the plugin settings and choose **Disconnect**.

## How to read the answer

- **Drops** or **climbs** means the pressure changes by 2 hPa or more within 6 hours. You see the biggest change of the next 12 hours, with its first and last hour.
- **Steady** means it stays under that.
- **hPa** is the usual unit for air pressure. The written answer also gives inches of mercury (inHg).
- All times are local to the town you asked about.
- The numbers are for sea level, as in weather reports, so towns on mountains can be compared with towns on the coast.

## Where the numbers come from

The forecast is from [MET Norway](https://api.met.no/), the Norwegian Meteorological Institute, under the [CC BY 4.0 licence](https://creativecommons.org/licenses/by/4.0/). We work out the drops and climbs from its hourly numbers. The list of towns is from [GeoNames](https://www.geonames.org/), also CC BY 4.0. MET Norway does not endorse this tool.

## The MigraCue app

A button on the card opens MigraCue in the App Store. MigraCue is the migraine diary for iPhone by the makers of this tool. It shows the air pressure for the hours ahead at your place, also as a widget. You don't need the app to use the tool. The app uses Apple Weather, so its numbers can differ a little.

## What it can't do

- It covers towns of about 5,000 people or more, not street addresses.
- It looks two to three days ahead. Every forecast can be wrong.
- It reports weather only. It does not know anything about you or your health, and it gives no medical advice.

## If something goes wrong

- **"I could not find that place":** try the nearest larger town or add the country.
- **"The weather service is not answering":** wait a few minutes and ask again.
- Anything else: write to {{mail}}.

What happens to your question is on the [privacy page of this tool](/pressure-tool/privacy/). There are also short [terms](/pressure-tool/terms/).
