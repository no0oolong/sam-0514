/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *     http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */
import {labelTypeAtom} from '@/demo/atoms';
import {AddFilled, SubtractFilled} from '@carbon/icons-react';
import {useAtom} from 'jotai';

export default function PointsToggle() {
  const [labelType, setLabelType] = useAtom(labelTypeAtom);
  const isPositive = labelType === 'positive';

  const buttonStyle = (selected: boolean) =>
    `h-14 rounded-xl border text-base font-semibold transition-colors flex items-center justify-center gap-2 whitespace-nowrap ${
      selected
        ? 'border-white bg-graydark-800 text-white shadow-[inset_0_0_0_1px_rgba(255,255,255,0.18)]'
        : 'border-graydark-700 bg-graydark-900 text-gray-300 hover:bg-graydark-700 hover:text-white'
    }`;

  return (
    <div className="w-full md:ml-2">
      <div className="grid grid-cols-2 gap-2 rounded-2xl bg-black/30 p-1">
        <button
          className={buttonStyle(isPositive)}
          onClick={() => setLabelType('positive')}>
          <AddFilled size={22} className="shrink-0 text-blue-500" />
          <span>添加</span>
        </button>
        <button
          className={buttonStyle(!isPositive)}
          onClick={() => setLabelType('negative')}>
          <SubtractFilled size={22} className="shrink-0 text-red-400" />
          <span>去除</span>
        </button>
      </div>
    </div>
  );
}
