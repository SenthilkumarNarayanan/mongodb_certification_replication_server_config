// Create replicase

test> rs.initiate({
|   _id: "rs0",
|   members: [
|     { _id: 0, host: "localhost:27017" },
|     { _id: 1, host: "localhost:27018" },
|     { _id: 2, host: "localhost:27019" }
|   ]
| })
{
  ok: 1,
  '$clusterTime': {
    clusterTime: Timestamp({ t: 1773593289, i: 1 }),
    signature: {
      hash: Binary.createFromBase64('AAAAAAAAAAAAAAAAAAAAAAAAAAA=', 0),
      keyId: Long('0')
    }
  },
  operationTime: Timestamp({ t: 1773593289, i: 1 })
}
rs0 [direct: secondary] test> rs.status()
{
  set: 'rs0',
  date: ISODate('2026-03-15T16:48:31.494Z'),
  myState: 1,
  term: Long('1'),
  syncSourceHost: '',
  syncSourceId: -1,
  heartbeatIntervalMillis: Long('2000'),
  majorityVoteCount: 2,
  writeMajorityCount: 2,
  votingMembersCount: 3,
  writableVotingMembersCount: 3,
  optimes: {
    lastCommittedOpTime: { ts: Timestamp({ t: 1773593300, i: 16 }), t: Long('1') },
    lastCommittedWallTime: ISODate('2026-03-15T16:48:20.444Z'),
    readConcernMajorityOpTime: { ts: Timestamp({ t: 1773593300, i: 16 }), t: Long('1') },
    appliedOpTime: { ts: Timestamp({ t: 1773593300, i: 16 }), t: Long('1') },
    durableOpTime: { ts: Timestamp({ t: 1773593300, i: 16 }), t: Long('1') },
    writtenOpTime: { ts: Timestamp({ t: 1773593300, i: 16 }), t: Long('1') },
    lastAppliedWallTime: ISODate('2026-03-15T16:48:20.444Z'),
    lastDurableWallTime: ISODate('2026-03-15T16:48:20.444Z'),
    lastWrittenWallTime: ISODate('2026-03-15T16:48:20.444Z')
  },
  lastStableRecoveryTimestamp: Timestamp({ t: 1773593289, i: 1 }),
  electionCandidateMetrics: {
    lastElectionReason: 'electionTimeout',
    lastElectionDate: ISODate('2026-03-15T16:48:20.303Z'),
    electionTerm: Long('1'),
    lastCommittedOpTimeAtElection: { ts: Timestamp({ t: 1773593289, i: 1 }), t: Long('-1') },
    lastSeenWrittenOpTimeAtElection: { ts: Timestamp({ t: 1773593289, i: 1 }), t: Long('-1') },
    lastSeenOpTimeAtElection: { ts: Timestamp({ t: 1773593289, i: 1 }), t: Long('-1') },
    numVotesNeeded: 2,
    priorityAtElection: 1,
    electionTimeoutMillis: Long('10000'),
    numCatchUpOps: Long('0'),
    newTermStartDate: ISODate('2026-03-15T16:48:20.363Z'),
    wMajorityWriteAvailabilityDate: ISODate('2026-03-15T16:48:20.881Z')
  },
  members: [
    {
      _id: 0,
      name: 'localhost:27017',
      health: 1,
      state: 1,
      stateStr: 'PRIMARY',
      uptime: 157,
      optime: { ts: Timestamp({ t: 1773593300, i: 16 }), t: Long('1') },
      optimeDate: ISODate('2026-03-15T16:48:20.000Z'),
      optimeWritten: { ts: Timestamp({ t: 1773593300, i: 16 }), t: Long('1') },
      optimeWrittenDate: ISODate('2026-03-15T16:48:20.000Z'),
      lastAppliedWallTime: ISODate('2026-03-15T16:48:20.444Z'),
      lastDurableWallTime: ISODate('2026-03-15T16:48:20.444Z'),
      lastWrittenWallTime: ISODate('2026-03-15T16:48:20.444Z'),
      syncSourceHost: '',
      syncSourceId: -1,
      infoMessage: 'Could not find member to sync from',
      electionTime: Timestamp({ t: 1773593300, i: 1 }),
      electionDate: ISODate('2026-03-15T16:48:20.000Z'),
      configVersion: 1,
      configTerm: 1,
      self: true,
      lastHeartbeatMessage: ''
    },
    {
      _id: 1,
      name: 'localhost:27018',
      health: 1,
      state: 2,
      stateStr: 'SECONDARY',
      uptime: 21,
      optime: { ts: Timestamp({ t: 1773593300, i: 16 }), t: Long('1') },
      optimeDurable: { ts: Timestamp({ t: 1773593300, i: 16 }), t: Long('1') },
      optimeWritten: { ts: Timestamp({ t: 1773593300, i: 16 }), t: Long('1') },
      optimeDate: ISODate('2026-03-15T16:48:20.000Z'),
      optimeDurableDate: ISODate('2026-03-15T16:48:20.000Z'),
      optimeWrittenDate: ISODate('2026-03-15T16:48:20.000Z'),
      lastAppliedWallTime: ISODate('2026-03-15T16:48:20.444Z'),
      lastDurableWallTime: ISODate('2026-03-15T16:48:20.444Z'),
      lastWrittenWallTime: ISODate('2026-03-15T16:48:20.444Z'),
      lastHeartbeat: ISODate('2026-03-15T16:48:30.379Z'),
      lastHeartbeatRecv: ISODate('2026-03-15T16:48:31.409Z'),
      pingMs: Long('0'),
      lastHeartbeatMessage: '',
      syncSourceHost: 'localhost:27017',
      syncSourceId: 0,
      infoMessage: '',
      configVersion: 1,
      configTerm: 1
    },
    {
      _id: 2,
      name: 'localhost:27019',
      health: 1,
      state: 2,
      stateStr: 'SECONDARY',
      uptime: 21,
      optime: { ts: Timestamp({ t: 1773593300, i: 16 }), t: Long('1') },
      optimeDurable: { ts: Timestamp({ t: 1773593300, i: 16 }), t: Long('1') },
      optimeWritten: { ts: Timestamp({ t: 1773593300, i: 16 }), t: Long('1') },
      optimeDate: ISODate('2026-03-15T16:48:20.000Z'),
      optimeDurableDate: ISODate('2026-03-15T16:48:20.000Z'),
      optimeWrittenDate: ISODate('2026-03-15T16:48:20.000Z'),
      lastAppliedWallTime: ISODate('2026-03-15T16:48:20.444Z'),
      lastDurableWallTime: ISODate('2026-03-15T16:48:20.444Z'),
      lastWrittenWallTime: ISODate('2026-03-15T16:48:20.444Z'),
      lastHeartbeat: ISODate('2026-03-15T16:48:30.379Z'),
      lastHeartbeatRecv: ISODate('2026-03-15T16:48:31.409Z'),
      pingMs: Long('0'),
      lastHeartbeatMessage: '',
      syncSourceHost: 'localhost:27017',
      syncSourceId: 0,
      infoMessage: '',
      configVersion: 1,
      configTerm: 1
    }
  ],
  ok: 1,
  '$clusterTime': {
    clusterTime: Timestamp({ t: 1773593300, i: 16 }),
    signature: {
      hash: Binary.createFromBase64('AAAAAAAAAAAAAAAAAAAAAAAAAAA=', 0),
      keyId: Long('0')
    }
  },
  operationTime: Timestamp({ t: 1773593300, i: 16 })
}
rs0 [direct: primary] test>
// test primary can write the data
rs0 [direct: primary] test> use testdb
switched to db testdb
rs0 [direct: primary] testdb> db.products.insertOne({name:"Laptop",price:80000})
{
  acknowledged: true,
  insertedId: ObjectId('69b6e36c5d611016ba7c2907')
}
rs0 [direct: primary] testdb>

// secondary can read data and unable to write data
rs0 [direct: secondary] testdb> db.products.find()
[
  {
    _id: ObjectId('69b6e36c5d611016ba7c2907'),
    name: 'Laptop',
    price: 80000
  }
]
rs0 [direct: secondary] testdb>
//
rs0 [direct: secondary] testdb> db.products.insertOne({name:"Laptop",price:80000})
MongoServerError[NotWritablePrimary]: not primary
rs0 [direct: secondary] testdb>

//checked rs status 
    //   _id: 1,
    //   name: 'localhost:27018',
    //   health: 1,
    //   state: 2,
    //   stateStr: 'SECONDARY',

rs0 [direct: secondary] testdb> rs.status()
{
  set: 'rs0',
  date: ISODate('2026-03-15T16:56:10.515Z'),
  myState: 2,
  term: Long('1'),
  syncSourceHost: 'localhost:27017',
  syncSourceId: 0,
  heartbeatIntervalMillis: Long('2000'),
  majorityVoteCount: 2,
  writeMajorityCount: 2,
  votingMembersCount: 3,
  writableVotingMembersCount: 3,
  optimes: {
    lastCommittedOpTime: { ts: Timestamp({ t: 1773593760, i: 1 }), t: Long('1') },
    lastCommittedWallTime: ISODate('2026-03-15T16:56:00.755Z'),
    readConcernMajorityOpTime: { ts: Timestamp({ t: 1773593760, i: 1 }), t: Long('1') },
    appliedOpTime: { ts: Timestamp({ t: 1773593760, i: 1 }), t: Long('1') },
    durableOpTime: { ts: Timestamp({ t: 1773593760, i: 1 }), t: Long('1') },
    writtenOpTime: { ts: Timestamp({ t: 1773593760, i: 1 }), t: Long('1') },
    lastAppliedWallTime: ISODate('2026-03-15T16:56:00.755Z'),
    lastDurableWallTime: ISODate('2026-03-15T16:56:00.755Z'),
    lastWrittenWallTime: ISODate('2026-03-15T16:56:00.755Z')
  },
  lastStableRecoveryTimestamp: Timestamp({ t: 1773593720, i: 1 }),
  electionParticipantMetrics: {
    votedForCandidate: true,
    electionTerm: Long('1'),
    lastVoteDate: ISODate('2026-03-15T16:48:20.309Z'),
    electionCandidateMemberId: 0,
    voteReason: '',
    lastWrittenOpTimeAtElection: { ts: Timestamp({ t: 1773593289, i: 1 }), t: Long('-1') },
    maxWrittenOpTimeInSet: { ts: Timestamp({ t: 1773593289, i: 1 }), t: Long('-1') },
    lastAppliedOpTimeAtElection: { ts: Timestamp({ t: 1773593289, i: 1 }), t: Long('-1') },
    maxAppliedOpTimeInSet: { ts: Timestamp({ t: 1773593289, i: 1 }), t: Long('-1') },
    priorityAtElection: 1,
    newTermStartDate: ISODate('2026-03-15T16:48:20.363Z'),
    newTermAppliedDate: ISODate('2026-03-15T16:48:20.918Z')
  },
  members: [
    {
      _id: 0,
      name: 'localhost:27017',
      health: 1,
      state: 1,
      stateStr: 'PRIMARY',
      uptime: 480,
      optime: { ts: Timestamp({ t: 1773593760, i: 1 }), t: Long('1') },
      optimeDurable: { ts: Timestamp({ t: 1773593760, i: 1 }), t: Long('1') },
      optimeWritten: { ts: Timestamp({ t: 1773593760, i: 1 }), t: Long('1') },
      optimeDate: ISODate('2026-03-15T16:56:00.000Z'),
      optimeDurableDate: ISODate('2026-03-15T16:56:00.000Z'),
      optimeWrittenDate: ISODate('2026-03-15T16:56:00.000Z'),
      lastAppliedWallTime: ISODate('2026-03-15T16:56:00.755Z'),
      lastDurableWallTime: ISODate('2026-03-15T16:56:00.755Z'),
      lastWrittenWallTime: ISODate('2026-03-15T16:56:00.755Z'),
      lastHeartbeat: ISODate('2026-03-15T16:56:09.478Z'),
      lastHeartbeatRecv: ISODate('2026-03-15T16:56:10.374Z'),
      pingMs: Long('0'),
      lastHeartbeatMessage: '',
      syncSourceHost: '',
      syncSourceId: -1,
      infoMessage: '',
      electionTime: Timestamp({ t: 1773593300, i: 1 }),
      electionDate: ISODate('2026-03-15T16:48:20.000Z'),
      configVersion: 1,
      configTerm: 1
    },
    {
      _id: 1,
      name: 'localhost:27018',
      health: 1,
      state: 2,
      stateStr: 'SECONDARY',
      uptime: 581,
      optime: { ts: Timestamp({ t: 1773593760, i: 1 }), t: Long('1') },
      optimeDate: ISODate('2026-03-15T16:56:00.000Z'),
      optimeWritten: { ts: Timestamp({ t: 1773593760, i: 1 }), t: Long('1') },
      optimeWrittenDate: ISODate('2026-03-15T16:56:00.000Z'),
      lastAppliedWallTime: ISODate('2026-03-15T16:56:00.755Z'),
      lastDurableWallTime: ISODate('2026-03-15T16:56:00.755Z'),
      lastWrittenWallTime: ISODate('2026-03-15T16:56:00.755Z'),
      syncSourceHost: 'localhost:27017',
      syncSourceId: 0,
      infoMessage: '',
      configVersion: 1,
      configTerm: 1,
      self: true,
      lastHeartbeatMessage: ''
    },
    {
      _id: 2,
      name: 'localhost:27019',
      health: 1,
      state: 2,
      stateStr: 'SECONDARY',
      uptime: 480,
      optime: { ts: Timestamp({ t: 1773593760, i: 1 }), t: Long('1') },
      optimeDurable: { ts: Timestamp({ t: 1773593760, i: 1 }), t: Long('1') },
      optimeWritten: { ts: Timestamp({ t: 1773593760, i: 1 }), t: Long('1') },
      optimeDate: ISODate('2026-03-15T16:56:00.000Z'),
      optimeDurableDate: ISODate('2026-03-15T16:56:00.000Z'),
      optimeWrittenDate: ISODate('2026-03-15T16:56:00.000Z'),
      lastAppliedWallTime: ISODate('2026-03-15T16:56:00.755Z'),
      lastDurableWallTime: ISODate('2026-03-15T16:56:00.755Z'),
      lastWrittenWallTime: ISODate('2026-03-15T16:56:00.755Z'),
      lastHeartbeat: ISODate('2026-03-15T16:56:09.478Z'),
      lastHeartbeatRecv: ISODate('2026-03-15T16:56:09.478Z'),
      pingMs: Long('0'),
      lastHeartbeatMessage: '',
      syncSourceHost: 'localhost:27017',
      syncSourceId: 0,
      infoMessage: '',
      configVersion: 1,
      configTerm: 1
    }
  ],
  ok: 1,
  '$clusterTime': {
    clusterTime: Timestamp({ t: 1773593760, i: 1 }),
    signature: {
      hash: Binary.createFromBase64('AAAAAAAAAAAAAAAAAAAAAAAAAAA=', 0),
      keyId: Long('0')
    }
  },
  operationTime: Timestamp({ t: 1773593760, i: 1 })
}
rs0 [direct: secondary] testdb>