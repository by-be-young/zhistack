// 真题原卷题目：体积占全站题库的绝大多数，按需动态加载，避免首屏把 4000+ 道原卷题一起打包。
// 题目内容只在真题列表、真题作答/复盘、含原卷题的错题本中按需装载。
import { withMaterial } from '../papers/material.js'
import { withKnowledgeIds } from './normalize.js'
import { questions2025_408 } from '../papers/2025-408.js'
import { questions2025_math1 } from '../papers/2025-math1.js'
import { questions2025_en1 } from '../papers/2025-en1.js'
import { questions2025_pol } from '../papers/2025-pol.js'
import { questions2024_408 } from '../papers/2024-408.js'
import { questions2024_pol } from '../papers/2024-pol.js'
import { questions2024_math1 } from '../papers/2024-math1.js'
import { questions2024_en1 } from '../papers/2024-en1.js'
import { questions2023_en1 } from '../papers/2023-en1.js'
import { questions2023_pol } from '../papers/2023-pol.js'
import { questions2023_math1 } from '../papers/2023-math1.js'
import { questions2023_408 } from '../papers/2023-408.js'
import { questions2022_408 } from '../papers/2022-408.js'
import { questions2022_math1 } from '../papers/2022-math1.js'
import { questions2022_en1 } from '../papers/2022-en1.js'
import { questions2022_pol } from '../papers/2022-pol.js'
import { questions2009_408 } from '../papers/2009-408.js'
import { questions2010_408 } from '../papers/2010-408.js'
import { questions2011_408 } from '../papers/2011-408.js'
import { questions2012_408 } from '../papers/2012-408.js'
import { questions2013_408 } from '../papers/2013-408.js'
import { questions2014_408 } from '../papers/2014-408.js'
import { questions2015_408 } from '../papers/2015-408.js'
import { questions2016_408 } from '../papers/2016-408.js'
import { questions2017_408 } from '../papers/2017-408.js'
import { questions2018_408 } from '../papers/2018-408.js'
import { questions2019_408 } from '../papers/2019-408.js'
import { questions2020_408 } from '../papers/2020-408.js'
import { questions2021_408 } from '../papers/2021-408.js'
import { questions2026_408 } from '../papers/2026-408.js'
import { questions2010_pol } from '../papers/2010-pol.js'
import { questions2011_pol } from '../papers/2011-pol.js'
import { questions2012_pol } from '../papers/2012-pol.js'
import { questions2013_pol } from '../papers/2013-pol.js'
import { questions2014_pol } from '../papers/2014-pol.js'
import { questions2015_pol } from '../papers/2015-pol.js'
import { questions2016_pol } from '../papers/2016-pol.js'
import { questions2017_pol } from '../papers/2017-pol.js'
import { questions2018_pol } from '../papers/2018-pol.js'
import { questions2019_pol } from '../papers/2019-pol.js'
import { questions2020_pol } from '../papers/2020-pol.js'
import { questions2021_pol } from '../papers/2021-pol.js'
import { questions2026_pol } from '../papers/2026-pol.js'
import { questions2010_en1 } from '../papers/2010-en1.js'
import { questions2011_en1 } from '../papers/2011-en1.js'
import { questions2012_en1 } from '../papers/2012-en1.js'
import { questions2013_en1 } from '../papers/2013-en1.js'
import { questions2014_en1 } from '../papers/2014-en1.js'
import { questions2015_en1 } from '../papers/2015-en1.js'
import { questions2016_en1 } from '../papers/2016-en1.js'
import { questions2017_en1 } from '../papers/2017-en1.js'
import { questions2018_en1 } from '../papers/2018-en1.js'
import { questions2019_en1 } from '../papers/2019-en1.js'
import { questions2020_en1 } from '../papers/2020-en1.js'
import { questions2021_en1 } from '../papers/2021-en1.js'
import { questions2026_en1 } from '../papers/2026-en1.js'
import { questions2008_math1 } from '../papers/2008-math1.js'
import { questions2009_math1 } from '../papers/2009-math1.js'
import { questions2010_math1 } from '../papers/2010-math1.js'
import { questions2011_math1 } from '../papers/2011-math1.js'
import { questions2012_math1 } from '../papers/2012-math1.js'
import { questions2013_math1 } from '../papers/2013-math1.js'
import { questions2014_math1 } from '../papers/2014-math1.js'
import { questions2015_math1 } from '../papers/2015-math1.js'
import { questions2016_math1 } from '../papers/2016-math1.js'
import { questions2017_math1 } from '../papers/2017-math1.js'
import { questions2018_math1 } from '../papers/2018-math1.js'
import { questions2019_math1 } from '../papers/2019-math1.js'
import { questions2020_math1 } from '../papers/2020-math1.js'
import { questions2021_math1 } from '../papers/2021-math1.js'
import { questions2026_math1 } from '../papers/2026-math1.js'
import { questions2008_math2 } from '../papers/2008-math2.js'
import { questions2009_math2 } from '../papers/2009-math2.js'
import { questions2010_math2 } from '../papers/2010-math2.js'
import { questions2011_math2 } from '../papers/2011-math2.js'
import { questions2012_math2 } from '../papers/2012-math2.js'
import { questions2013_math2 } from '../papers/2013-math2.js'
import { questions2014_math2 } from '../papers/2014-math2.js'
import { questions2015_math2 } from '../papers/2015-math2.js'
import { questions2016_math2 } from '../papers/2016-math2.js'
import { questions2017_math2 } from '../papers/2017-math2.js'
import { questions2018_math2 } from '../papers/2018-math2.js'
import { questions2019_math2 } from '../papers/2019-math2.js'
import { questions2020_math2 } from '../papers/2020-math2.js'
import { questions2021_math2 } from '../papers/2021-math2.js'
import { questions2022_math2 } from '../papers/2022-math2.js'
import { questions2023_math2 } from '../papers/2023-math2.js'
import { questions2024_math2 } from '../papers/2024-math2.js'
import { questions2025_math2 } from '../papers/2025-math2.js'
import { questions2026_math2 } from '../papers/2026-math2.js'
import { questions2008_math3 } from '../papers/2008-math3.js'
import { questions2009_math3 } from '../papers/2009-math3.js'
import { questions2010_math3 } from '../papers/2010-math3.js'
import { questions2011_math3 } from '../papers/2011-math3.js'
import { questions2012_math3 } from '../papers/2012-math3.js'
import { questions2013_math3 } from '../papers/2013-math3.js'
import { questions2014_math3 } from '../papers/2014-math3.js'
import { questions2015_math3 } from '../papers/2015-math3.js'
import { questions2016_math3 } from '../papers/2016-math3.js'
import { questions2017_math3 } from '../papers/2017-math3.js'
import { questions2018_math3 } from '../papers/2018-math3.js'
import { questions2019_math3 } from '../papers/2019-math3.js'
import { questions2020_math3 } from '../papers/2020-math3.js'
import { questions2021_math3 } from '../papers/2021-math3.js'
import { questions2022_math3 } from '../papers/2022-math3.js'
import { questions2023_math3 } from '../papers/2023-math3.js'
import { questions2024_math3 } from '../papers/2024-math3.js'
import { questions2025_math3 } from '../papers/2025-math3.js'
import { questions2026_math3 } from '../papers/2026-math3.js'
import { questions2010_en2 } from '../papers/2010-en2.js'
import { questions2011_en2 } from '../papers/2011-en2.js'
import { questions2012_en2 } from '../papers/2012-en2.js'
import { questions2013_en2 } from '../papers/2013-en2.js'
import { questions2014_en2 } from '../papers/2014-en2.js'
import { questions2015_en2 } from '../papers/2015-en2.js'
import { questions2016_en2 } from '../papers/2016-en2.js'
import { questions2017_en2 } from '../papers/2017-en2.js'
import { questions2018_en2 } from '../papers/2018-en2.js'
import { questions2019_en2 } from '../papers/2019-en2.js'
import { questions2020_en2 } from '../papers/2020-en2.js'
import { questions2021_en2 } from '../papers/2021-en2.js'
import { questions2022_en2 } from '../papers/2022-en2.js'
import { questions2023_en2 } from '../papers/2023-en2.js'
import { questions2024_en2 } from '../papers/2024-en2.js'
import { questions2025_en2 } from '../papers/2025-en2.js'
import { questions2026_en2 } from '../papers/2026-en2.js'

export const paperQuestions = [
  ...questions2026_en2,
  ...questions2025_en2,
  ...questions2024_en2,
  ...questions2023_en2,
  ...questions2022_en2,
  ...questions2021_en2,
  ...questions2020_en2,
  ...questions2019_en2,
  ...questions2018_en2,
  ...questions2017_en2,
  ...questions2016_en2,
  ...questions2015_en2,
  ...questions2014_en2,
  ...questions2013_en2,
  ...questions2012_en2,
  ...questions2011_en2,
  ...questions2010_en2,
  ...questions2026_math3,
  ...questions2025_math3,
  ...questions2024_math3,
  ...questions2023_math3,
  ...questions2022_math3,
  ...questions2021_math3,
  ...questions2020_math3,
  ...questions2019_math3,
  ...questions2018_math3,
  ...questions2017_math3,
  ...questions2016_math3,
  ...questions2015_math3,
  ...questions2014_math3,
  ...questions2013_math3,
  ...questions2012_math3,
  ...questions2011_math3,
  ...questions2010_math3,
  ...questions2009_math3,
  ...questions2008_math3,
  ...questions2026_math2,
  ...questions2025_math2,
  ...questions2024_math2,
  ...questions2023_math2,
  ...questions2022_math2,
  ...questions2021_math2,
  ...questions2020_math2,
  ...questions2019_math2,
  ...questions2018_math2,
  ...questions2017_math2,
  ...questions2016_math2,
  ...questions2015_math2,
  ...questions2014_math2,
  ...questions2013_math2,
  ...questions2012_math2,
  ...questions2011_math2,
  ...questions2010_math2,
  ...questions2009_math2,
  ...questions2008_math2,
    ...questions2026_math1,
    ...questions2021_math1,
    ...questions2020_math1,
    ...questions2019_math1,
    ...questions2018_math1,
    ...questions2017_math1,
    ...questions2016_math1,
    ...questions2015_math1,
    ...questions2014_math1,
    ...questions2013_math1,
    ...questions2012_math1,
    ...questions2011_math1,
    ...questions2010_math1,
    ...questions2009_math1,
    ...questions2008_math1,
  ...questions2026_en1,
  ...questions2021_en1,
  ...questions2020_en1,
  ...questions2019_en1,
  ...questions2018_en1,
  ...questions2017_en1,
  ...questions2016_en1,
  ...questions2015_en1,
  ...questions2014_en1,
  ...questions2013_en1,
  ...questions2012_en1,
  ...questions2011_en1,
  ...questions2010_en1,
  ...questions2026_pol.map(withMaterial),
  ...questions2021_pol.map(withMaterial),
  ...questions2020_pol.map(withMaterial),
  ...questions2019_pol.map(withMaterial),
  ...questions2018_pol.map(withMaterial),
  ...questions2017_pol.map(withMaterial),
  ...questions2016_pol.map(withMaterial),
  ...questions2015_pol.map(withMaterial),
  ...questions2014_pol.map(withMaterial),
  ...questions2013_pol.map(withMaterial),
  ...questions2012_pol.map(withMaterial),
  ...questions2011_pol.map(withMaterial),
  ...questions2010_pol.map(withMaterial),
  ...questions2025_408,
  ...questions2026_408,
  ...questions2021_408,
  ...questions2020_408,
  ...questions2019_408,
  ...questions2018_408,
  ...questions2017_408,
  ...questions2016_408,
  ...questions2015_408,
  ...questions2014_408,
  ...questions2013_408,
  ...questions2012_408,
  ...questions2011_408,
  ...questions2010_408,
  ...questions2009_408,
  ...questions2025_math1,
  ...questions2025_en1,
  ...questions2025_pol.map(withMaterial),
  ...questions2024_408,
  ...questions2024_pol.map(withMaterial),
  ...questions2024_math1,
  ...questions2024_en1,
  ...questions2023_en1,
  ...questions2023_pol.map(withMaterial),
  ...questions2023_math1,
  ...questions2023_408,
  ...questions2022_408,
  ...questions2022_math1,
  ...questions2022_en1,
  ...questions2022_pol.map(withMaterial)
].map(withKnowledgeIds)
