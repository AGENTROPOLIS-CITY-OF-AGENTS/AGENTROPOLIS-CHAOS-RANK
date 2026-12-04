/** Offline heuristic only. Input gates are self-attestations, not verified authority. No IO. */
export function evaluate(input) {
 const weights={trend:20,novelty:20,humor:10,utility:20,discourse:10,alignment:20};
 const checks=["claimsVerified","rightsCleared","noFabrication","noManipulation","privacyCleared"];
 const reasons=[];
 if(!input||typeof input!=="object"||Array.isArray(input)) return {status:"DENY",reasons:["invalid_input"],score:null,breakout:null,publishAuthorized:false};
 for(const c of checks) if(input.gates?.[c]!==true) reasons.push("gate:"+c);
 if(typeof input.evidenceId!=="string"||!input.evidenceId.trim()) reasons.push("missing_evidence_id");
 if(!["synthetic","observed"].includes(input.mode)) reasons.push("invalid_mode");
 if(input.mode==="observed"&&(!Array.isArray(input.sourceRefs)||!input.sourceRefs.length||input.sourceRefs.some(s=>typeof s!=="string"||!s.trim()))) reasons.push("missing_source_refs");
 for(const k of Object.keys(weights)){const v=input.features?.[k];if(typeof v!=="number"||!Number.isFinite(v)||v<0||v>100) reasons.push("invalid_feature:"+k);}
 const {views,followers,ageHours}=input.metrics||{};
 if(!Number.isSafeInteger(views)||views<0||!Number.isSafeInteger(followers)||followers<0||typeof ageHours!=="number"||!Number.isFinite(ageHours)||ageHours<=0) reasons.push("invalid_metrics");
 if(reasons.length) return {status:"DENY",reasons,score:null,breakout:null,publishAuthorized:false};
 const score=Object.entries(weights).reduce((s,[k,w])=>s+input.features[k]*w/100,0);
 return {status:"REVIEW_ONLY",mode:input.mode,evidenceId:input.evidenceId,modelVersion:"bie54-heuristic-0.1",score,breakout:followers>0?views/followers:null,viewsPerHour:views/ageHours,uncertainty:"UNCALIBRATED",gates:"SELF_ATTESTED_NOT_VERIFIED",publishAuthorized:false};
}
