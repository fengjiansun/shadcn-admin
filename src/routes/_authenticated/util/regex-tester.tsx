import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Highlight, themes } from 'prism-react-renderer'
import 'prismjs/components/prism-regex'

export default function RegexTester() {
  const [regex, setRegex] = useState('')
  const [flags, setFlags] = useState('g')
  const [testString, setTestString] = useState('')
  const [matches, setMatches] = useState<RegExpMatchArray | null>(null)
  const [error, setError] = useState('')

  const handleTest = () => {
    try {
      setError('')
      const reg = new RegExp(regex, flags)
      const result = testString.match(reg)
      setMatches(result)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Invalid regular expression')
      setMatches(null)
    }
  }

  const renderHighlightedText = () => {
    if (!matches || matches.length === 0) return testString

    const parts: JSX.Element[] = []
    let lastIndex = 0

    matches.forEach((match, index) => {
      const matchIndex = testString.indexOf(match, lastIndex)
      if (matchIndex === -1) return

      // Add text before match
      if (matchIndex > lastIndex) {
        parts.push(
          <span key={`text-${index}`}>
            {testString.slice(lastIndex, matchIndex)}
          </span>
        )
      }

      // Add highlighted match
      parts.push(
        <span
          key={`match-${index}`}
          className="bg-yellow-200 text-black px-1 rounded font-mono"
        >
          {match}
        </span>
      )

      lastIndex = matchIndex + match.length
    })

    // Add remaining text after last match
    if (lastIndex < testString.length) {
      parts.push(
        <span key="text-remaining">{testString.slice(lastIndex)}</span>
      )
    }

    return parts
  }

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-6">正则表达式测试器</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* 输入区域 */}
        <Card>
          <CardHeader>
            <CardTitle>测试你的正则表达式</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center space-x-2">
              <span className="text-gray-500">/</span>
              <Input
                placeholder="输入正则表达式模式"
                value={regex}
                onChange={(e) => setRegex(e.target.value)}
                className="flex-1 font-mono"
              />
              <span className="text-gray-500">/</span>
              <Input
                placeholder="标志"
                value={flags}
                onChange={(e) => setFlags(e.target.value)}
                className="w-20 font-mono"
              />
            </div>
            {regex && (
              <div className="mt-2 bg-gray-100 rounded px-3 py-2 font-mono text-sm">
                <Highlight
                  theme={themes.vsDark}
                  code={regex}
                  language="regex"
                >
                  {({ tokens, getLineProps, getTokenProps }) => (
                    <pre {...getLineProps()}>
                      {tokens.map((line, i) => (
                        <div key={i}>
                          {line.map((token, key) => (
                            <span key={key} {...getTokenProps({ token })} />
                          ))}
                        </div>
                      ))}
                    </pre>
                  )}
                </Highlight>
              </div>
            )}

            <Textarea
              placeholder="输入要测试的文本"
              value={testString}
              onChange={(e) => setTestString(e.target.value)}
              rows={5}
            />

            <Button onClick={handleTest} className="w-full">
              测试正则表达式
            </Button>

            {error && (
              <div className="text-red-500 text-sm mt-2">{error}</div>
            )}
          </CardContent>
        </Card>

        {/* 结果区域 */}
        <Card>
          <CardHeader>
            <CardTitle>结果</CardTitle>
          </CardHeader>
          <CardContent>
            {matches ? (
              <div>
                <p className="mb-2">
                  找到 <strong>{matches.length}</strong> 个匹配项：
                </p>
                <div className="bg-gray-100 p-3 rounded font-mono whitespace-pre-wrap">
                  {renderHighlightedText()}
                </div>
                <div className="mt-4">
                  <h3 className="font-semibold mb-2">匹配详情：</h3>
                  <ul className="space-y-1">
                    {matches.map((match, index) => (
                      <li key={index} className="text-sm">
                        匹配项 {index + 1}： <span className="font-mono">{match}</span>
                        {match.groups && Object.keys(match.groups).length > 0 && (
                          <div className="ml-4 mt-1">
                            分组：
                            {Object.entries(match.groups).map(([name, value]) => (
                              <div key={name} className="text-xs">
                                {name}： <span className="font-mono">{value}</span>
                              </div>
                            ))}
                          </div>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ) : (
              <p className="text-gray-500">未找到匹配项</p>
            )}
          </CardContent>
        </Card>
      </div>

      {/* 正则表达式文档 */}
      <Card className="mt-6">
        <CardHeader>
          <CardTitle>正则表达式文档</CardTitle>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="metacharacters" className="w-full">
            <TabsList className="mb-4">
              <TabsTrigger value="metacharacters">元字符</TabsTrigger>
              <TabsTrigger value="quantifiers">量词</TabsTrigger>
              <TabsTrigger value="flags">标志</TabsTrigger>
            </TabsList>

            <TabsContent value="metacharacters" className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h3 className="font-semibold mb-2">字符类</h3>
                  <ul className="space-y-1 text-sm">
                    <li><span className="font-mono">.</span> - 匹配除换行符外的任何字符</li>
                    <li><span className="font-mono">[abc]</span> - 匹配集合中的任何字符</li>
                    <li><span className="font-mono">[^abc]</span> - 匹配不在集合中的任何字符</li>
                    <li><span className="font-mono">[a-z]</span> - 匹配任何小写字母</li>
                    <li><span className="font-mono">[A-Z]</span> - 匹配任何大写字母</li>
                    <li><span className="font-mono">[0-9]</span> - 匹配任何数字</li>
                    <li><span className="font-mono">[a-zA-Z0-9]</span> - 匹配任何字母或数字</li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold mb-2">特殊字符</h3>
                  <ul className="space-y-1 text-sm">
                    <li><span className="font-mono">\d</span> - 匹配数字 (等价于 [0-9])</li>
                    <li><span className="font-mono">\D</span> - 匹配非数字 (等价于 [^0-9])</li>
                    <li><span className="font-mono">\w</span> - 匹配单词字符 (等价于 [a-zA-Z0-9_])</li>
                    <li><span className="font-mono">\W</span> - 匹配非单词字符 (等价于 [^a-zA-Z0-9_])</li>
                    <li><span className="font-mono">\s</span> - 匹配空白字符 (空格、制表符、换行符等)</li>
                    <li><span className="font-mono">\S</span> - 匹配非空白字符</li>
                    <li><span className="font-mono">\b</span> - 匹配单词边界</li>
                    <li><span className="font-mono">\B</span> - 匹配非单词边界</li>
                    <li><span className="font-mono">\n</span> - 匹配换行符</li>
                    <li><span className="font-mono">\t</span> - 匹配制表符</li>
                  </ul>
                </div>
              </div>
              <div>
                <h3 className="font-semibold mb-2">锚点</h3>
                <ul className="space-y-1 text-sm">
                  <li><span className="font-mono">^</span> - 匹配字符串的开头</li>
                  <li><span className="font-mono">$</span> - 匹配字符串的结尾</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold mb-2">转义字符</h3>
                <ul className="space-y-1 text-sm">
                  <li><span className="font-mono">\</span> - 转义特殊字符</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold mb-2">分组和引用</h3>
                <ul className="space-y-1 text-sm">
                  <li><span className="font-mono">(...)</span> - 捕获组</li>
                  <li><span className="font-mono">\1, \2, ...</span> - 反向引用</li>
                  <li><span className="font-mono">(?:...)</span> - 非捕获组</li>
                  <li><span className="font-mono">(?&lt;name&gt;...)</span> - 命名捕获组</li>
                  <li><span className="font-mono">\k&lt;name&gt;</span> - 命名反向引用</li>
                </ul>
              </div>
            </TabsContent>

            <TabsContent value="quantifiers" className="space-y-4">
              <div>
                <h3 className="font-semibold mb-2">基本量词</h3>
                <ul className="space-y-1 text-sm">
                  <li><span className="font-mono">*</span> - 匹配前面的元素零次或多次</li>
                  <li><span className="font-mono">+</span> - 匹配前面的元素一次或多次</li>
                  <li><span className="font-mono">?</span> - 匹配前面的元素零次或一次</li>
                  <li><span className="font-mono">{`{n}`}</span> - 匹配前面的元素恰好 n 次</li>
                  <li><span className="font-mono">{`{n,}`}</span> - 匹配前面的元素至少 n 次</li>
                  <li><span className="font-mono">{`{n,m}`}</span> - 匹配前面的元素至少 n 次但不超过 m 次</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold mb-2">贪婪与非贪婪</h3>
                <ul className="space-y-1 text-sm">
                  <li><span className="font-mono">{`*?`}</span> - 非贪婪匹配前面的元素零次或多次</li>
                  <li><span className="font-mono">{`+?`}</span> - 非贪婪匹配前面的元素一次或多次</li>
                  <li><span className="font-mono">{`??`}</span> - 非贪婪匹配前面的元素零次或一次</li>
                  <li><span className="font-mono">{`{n,}?`}</span> - 非贪婪匹配前面的元素至少 n 次</li>
                  <li><span className="font-mono">{`{n,m}?`}</span> - 非贪婪匹配前面的元素至少 n 次但不超过 m 次</li>
                </ul>
              </div>
            </TabsContent>

            <TabsContent value="flags" className="space-y-4">
              <div>
                <h3 className="font-semibold mb-2">正则表达式标志</h3>
                <ul className="space-y-1 text-sm">
                  <li><span className="font-mono">g</span> - 全局匹配</li>
                  <li><span className="font-mono">i</span> - 不区分大小写匹配</li>
                  <li><span className="font-mono">m</span> - 多行匹配</li>
                  <li><span className="font-mono">s</span> - 单行匹配 (使 . 匹配包括换行符在内的所有字符)</li>
                  <li><span className="font-mono">u</span> - Unicode 匹配</li>
                  <li><span className="font-mono">y</span> - 粘性匹配</li>
                </ul>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  )
}
