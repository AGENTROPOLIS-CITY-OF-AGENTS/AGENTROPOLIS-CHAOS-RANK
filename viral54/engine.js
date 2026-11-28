"use strict";
function analyze(rows) {
 if(!Array.isArray(rows)||rows.length>10000)throw Error("Expected array of at most 10,000 records");
 const validStates=["PUBLISHED","OBSERVED","INFERRED","TESTED","VERIFIED","UNKNOWN"];
 const known=["X","Instagram","TikTok","YouTube","Facebook","Threads","Reddit","LinkedIn","Pinterest","Bluesky","Mastodon","Snapchat","Twitch","Discord","Substack","Telegram","Rumble","Kick"];
 const seen=new Set();
 return rows.map(r=>{
 if(!r||!known.includes(r.platform)||typeof r.content_id!=="string"||!r.content_id.trim()||typeof r.source!=="string"||!r.source.trim()||!validStates.includes(r.evidence_state)||typeof r.metric_definition!=="string"||!r.metric_definition.trim()||typeof r.window!=="string"||!r.window.trim())throw Error("Missing or invalid platform, content ID, source, evidence state, metric definition or window");
 const id=JSON.stringify([r.platform,r.content_id,r.window]);if(seen.has(id))throw Error("Duplicate observation");seen.add(id);
 const count=k=>{const v=r[k];if(v==null)return null;if(!Number.isSafeInteger(v)||v<0)throw Error("Invalid "+k);return v};
 const views=count("views"),shares=count("shares"),newViewers=count("new_viewers_from_shares");
 const shareRate=views>0&&shares!==null?shares/views:null;
 const conversion=shares>0&&newViewers!==null?newViewers/shares:null;
 return {platform:r.platform,content_id:r.content_id,window:r.window,source:r.source,metric_definition:r.metric_definition,evidence_state:r.evidence_state,views,shares,new_viewers_from_shares:newViewers,share_rate:shareRate,viewers_per_share:conversion,k:shareRate!==null&&conversion!==null?shareRate*conversion:null};
 });
}
const Viral54={analyze};
if(typeof module!=="undefined")module.exports=Viral54;
